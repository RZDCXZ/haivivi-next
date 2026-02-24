import { db, Prisma } from "@repo/db";

import type {
  CreatePodcastInput,
  ListPodcastsQuery,
  PodcastFilter,
  PodcastGroupField,
  PodcastGroupResult,
  PodcastInclude,
  PodcastOption,
  PodcastWithIncludes,
  UpdatePodcastInput,
} from "./types";

/**
 * Podcast 服务函数
 */

/** 获取全部播客（供筛选下拉使用） */
export async function listAllPodcasts(): Promise<PodcastOption[]> {
  return await db.podcast.findMany({
    select: { id: true, title: true },
    orderBy: { title: "asc" },
  });
}

const buildWhereClause = ({ q, isPublished, characters }: PodcastFilter) => ({
  ...(q && {
    OR: [
      { title: { contains: q, mode: "insensitive" as const } },
      { description: { contains: q, mode: "insensitive" as const } },
    ],
  }),
  ...(isPublished !== undefined && { isPublished }),
  ...(characters && {
    characters: {
      some: {
        id: {
          in: Array.isArray(characters) ? characters : [characters],
        },
      },
    },
  }),
});

/** 获取播客列表 */
export async function listPodcasts<
  I extends PodcastInclude | undefined = undefined,
>(
  query: ListPodcastsQuery<I> = {} as ListPodcastsQuery<I>
): Promise<PodcastWithIncludes<I>[]> {
  const { page = 0, size = 10, include, ...filter } = query;
  const skip = page * size;

  return (await db.podcast.findMany({
    where: buildWhereClause(filter as PodcastFilter),
    include: include?.characters
      ? {
          characters: {
            select: {
              id: true,
              name: true,
              avatar: true,
            },
          },
        }
      : undefined,
    orderBy: [{ createdAt: "desc" }, { id: "asc" }],
    skip,
    take: size,
  })) as PodcastWithIncludes<I>[];
}

/** 获取播客列表总数 */
export async function countPodcasts(
  filter: PodcastFilter = {}
): Promise<number> {
  return await db.podcast.count({
    where: buildWhereClause(filter),
  });
}

/**
 * 播客聚合查询（供 countFacets 使用）
 *
 * 使用 raw SQL 而非 Prisma groupBy，因为 characters 是多对多关联，
 * 需要 JOIN 隐式关联表展开后按单个 character ID 分组
 */
export async function groupPodcasts<G extends PodcastGroupField>(
  group: [G, ...G[]],
  filter: PodcastFilter = {}
): Promise<PodcastGroupResult<G>[]> {
  const hasCharacters = group.includes("characters" as G);

  const selectCols = group
    .map((f) => (f === "characters" ? 'r."A" AS "characters"' : `p."${f}"`))
    .join(", ");

  const from = hasCharacters
    ? '"Podcast" p JOIN "_CharacterToPodcast" r ON r."B" = p."id"'
    : '"Podcast" p';

  const conditions: Prisma.Sql[] = [];
  if (filter.q) {
    conditions.push(
      Prisma.sql`(p."title" ILIKE ${`%${filter.q}%`} OR p."description" ILIKE ${`%${filter.q}%`})`
    );
  }
  if (filter.isPublished !== undefined) {
    conditions.push(Prisma.sql`p."isPublished" = ${filter.isPublished}`);
  }
  if (filter.characters) {
    const characterIds = Array.isArray(filter.characters)
      ? filter.characters
      : [filter.characters];
    conditions.push(
      Prisma.sql`EXISTS (SELECT 1 FROM "_CharacterToPodcast" WHERE "B" = p."id" AND "A" = ANY(${characterIds}))`
    );
  }
  const whereClause =
    conditions.length > 0
      ? Prisma.sql`WHERE ${Prisma.join(conditions, " AND ")}`
      : Prisma.empty;

  const groupByCols = group
    .map((f) => (f === "characters" ? 'r."A"' : `p."${f}"`))
    .join(", ");

  const results = await db.$queryRaw<Record<string, unknown>[]>`
    SELECT ${Prisma.raw(selectCols)}, COUNT(*) AS count
    FROM ${Prisma.raw(from)}
    ${whereClause}
    GROUP BY ${Prisma.raw(groupByCols)}
  `;

  return results.map((r) => {
    const item: Record<string, unknown> = { count: Number(r.count) };
    for (const field of group) {
      item[field] = r[field];
    }
    return item as PodcastGroupResult<G>;
  });
}

/** 获取单个播客 */
export async function getPodcast(id: string) {
  return await db.podcast.findUnique({
    where: { id },
  });
}

/** 创建播客 */
export async function createPodcast(data: CreatePodcastInput) {
  return await db.podcast.create({ data });
}

/** 更新播客 */
export async function updatePodcast(id: string, data: UpdatePodcastInput) {
  return await db.podcast.update({
    where: { id },
    data,
  });
}

/** 获取播客关联的角色列表 */
export async function getPodcastCharacters(
  id: string
): Promise<{ id: string; name: string }[]> {
  const podcast = await db.podcast.findUnique({
    where: { id },
    include: {
      characters: { select: { id: true, name: true } },
    },
  });

  return podcast?.characters ?? [];
}

/** 删除播客 */
export async function deletePodcast(id: string) {
  return await db.podcast.delete({
    where: { id },
  });
}
