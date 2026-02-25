import { db, Prisma } from "@repo/db";

import type {
  CreatePodcastInput,
  ListPodcastsQuery,
  Podcast,
  PodcastFilter,
  PodcastGroupField,
  PodcastGroupResult,
  PodcastInclude,
  PodcastReturn,
  PodcastsOptions,
  UpdatePodcastInput,
} from "./types";

/**
 * 播客服务
 *
 * CRUD 与分页列表，仅做数据访问，入参校验由上层（Actions）负责。
 */

function buildWhereClause(filter: PodcastFilter): Prisma.PodcastWhereInput {
  const { q, isPublished, characters } = filter;
  return {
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
  };
}

const includeKeys = ["characters"] as const;

function buildInclude(
  include?: PodcastInclude
): Prisma.PodcastInclude | undefined {
  const prismaInclude: Prisma.PodcastInclude = {};
  let hasAny = false;

  if (include) {
    for (const key of includeKeys) {
      if (include[key]) {
        prismaInclude[key] = true;
        hasAny = true;
      }
    }
  }

  return hasAny ? prismaInclude : undefined;
}

/**
 * 获取全部播客（供筛选下拉使用）
 */
export async function listAllPodcasts(): Promise<
  { id: string; title: string }[]
> {
  return await db.podcast.findMany({
    select: { id: true, title: true },
    orderBy: { title: "asc" },
  });
}

/**
 * 分页查询播客列表
 *
 * 支持标题/简介关键词筛选，按创建时间倒序。
 * 通过 options.include 动态加载关联。
 *
 * @param query - 分页（page, size）与筛选条件，默认 page=0, size=10
 * @param options - 可选，include 关联
 * @returns 当前页的播客列表
 */
export async function listPodcasts<
  I extends PodcastInclude | undefined = undefined,
>(
  query: ListPodcastsQuery = {},
  options: PodcastsOptions<I> = {} as PodcastsOptions<I>
): Promise<PodcastReturn<I>[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  const rows = await db.podcast.findMany({
    where: buildWhereClause(filter),
    include: buildInclude(options.include),
    orderBy: [{ createdAt: "desc" }, { id: "asc" }],
    skip,
    take: size,
  });

  return rows as PodcastReturn<I>[];
}

/**
 * 统计播客总数
 *
 * @param filter - 筛选条件（不含 page/size）
 * @returns 总记录数
 */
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
 * 采用 raw SQL，原因：
 * characters 是多对多关联，需 JOIN 隐式关联表展开后按单个 character ID 分组。
 */
const columnMap: Record<string, string> = {
  isPublished: "is_published",
};

const toCol = (f: string) => columnMap[f] ?? f;

export async function groupPodcasts<G extends PodcastGroupField>(
  group: [G, ...G[]],
  filter: PodcastFilter = {}
): Promise<PodcastGroupResult<G>[]> {
  const hasCharacters = group.includes("characters" as G);

  const selectCols = group
    .map((f) =>
      f === "characters" ? 'r."A" AS "characters"' : `p."${toCol(f)}" AS "${f}"`
    )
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
    conditions.push(Prisma.sql`p."is_published" = ${filter.isPublished}`);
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
    .map((f) => (f === "characters" ? 'r."A"' : `p."${toCol(f)}"`))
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

/**
 * 按 ID 查询单个播客
 *
 * @param id - 播客主键
 * @param options - 可选，include 关联
 * @returns 播客，不存在时为 null
 */
export async function getPodcast<
  I extends PodcastInclude | undefined = undefined,
>(
  id: string,
  options: PodcastsOptions<I> = {} as PodcastsOptions<I>
): Promise<PodcastReturn<I> | null> {
  const row = await db.podcast.findUnique({
    where: { id },
    include: buildInclude(options.include),
  });

  return (row as PodcastReturn<I>) ?? null;
}

/**
 * 创建播客
 *
 * @param data - 创建所需字段
 * @returns 创建后的完整记录
 */
export function createPodcast(data: CreatePodcastInput): Promise<Podcast> {
  return db.podcast.create({ data });
}

/**
 * 更新播客
 *
 * @param id - 播客主键
 * @param data - 待更新字段（部分即可）
 * @returns 更新后的完整记录
 */
export function updatePodcast(
  id: string,
  data: UpdatePodcastInput
): Promise<Podcast> {
  return db.podcast.update({
    where: { id },
    data,
  });
}

/**
 * 删除播客
 *
 * @param id - 播客主键
 * @returns 被删除前的记录
 */
export function deletePodcast(id: string): Promise<Podcast> {
  return db.podcast.delete({ where: { id } });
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
