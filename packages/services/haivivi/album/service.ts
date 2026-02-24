import { db, Prisma } from "@repo/db";

import type {
  AlbumFilter,
  AlbumGroupField,
  AlbumGroupResult,
  AlbumInclude,
  AlbumWithIncludes,
  ListAlbumsQuery,
} from "./types";

/**
 * Album 服务函数
 *
 * 服务层只负责数据库操作，输入验证由业务层（Actions）处理
 */
const buildWhereClause = ({ q, isPublished, characters }: AlbumFilter) => ({
  ...(q && {
    title: { contains: q, mode: "insensitive" as const },
  }),
  ...(isPublished !== undefined && { isPublished }),
  ...(characters && {
    characters: {
      some: {
        id: { in: Array.isArray(characters) ? characters : [characters] },
      },
    },
  }),
});

/** 获取专辑列表 */
export async function listAlbums<
  I extends AlbumInclude | undefined = undefined,
>(
  query: ListAlbumsQuery<I> = {} as ListAlbumsQuery<I>
): Promise<AlbumWithIncludes<I>[]> {
  const { page = 0, size = 10, include, ...filter } = query;
  const skip = page * size;

  const albums = await db.album.findMany({
    where: buildWhereClause(filter),
    include: {
      characters: include?.characters ? true : { select: { id: true } },
    },
    orderBy: { createdAt: "desc" },
    skip,
    take: size,
  });

  return albums as AlbumWithIncludes<I>[];
}

/** 获取专辑列表总数 */
export async function countAlbums(filter: AlbumFilter = {}): Promise<number> {
  return await db.album.count({
    where: buildWhereClause(filter),
  });
}

/** 获取全部专辑（供筛选下拉使用） */
export async function listAllAlbums(): Promise<
  { id: string; title: string }[]
> {
  return await db.album.findMany({
    select: { id: true, title: true },
    orderBy: { title: "asc" },
  });
}

/** 获取单个专辑 */
export async function getAlbum(
  id: string
): Promise<AlbumWithIncludes<{ characters: true }> | null> {
  const album = await db.album.findUnique({
    where: { id },
    include: { characters: true },
  });

  return album as AlbumWithIncludes<{ characters: true }> | null;
}

/** 删除专辑 */
export async function deleteAlbum(
  id: string
): Promise<AlbumWithIncludes<{ characters: true }>> {
  const album = await db.album.delete({
    where: { id },
    include: { characters: true },
  });

  return album as AlbumWithIncludes<{ characters: true }>;
}

/**
 * 专辑聚合查询（供 countFacets 使用）
 *
 * 不使用 Prisma groupBy，原因：
 * 1. characters 是多对多关联，需要 JOIN 隐式关联表展开后按单个 character ID 分组，
 *    Prisma groupBy 仅支持标量字段，无法对关联字段聚合
 * 2. 统一用 raw SQL 处理所有字段，避免关联字段与标量字段走两套逻辑
 */
export async function groupAlbums<G extends AlbumGroupField>(
  group: [G, ...G[]],
  filter: AlbumFilter = {}
): Promise<AlbumGroupResult<G>[]> {
  const hasCharacters = group.includes("characters" as G);

  // SELECT: characters 用关联表的 Character ID（_AlbumToCharacter 的 B 列），其余用列名
  const selectCols = group
    .map((f) => (f === "characters" ? 'r."B" AS "characters"' : `ct."${f}"`))
    .join(", ");

  // FROM: 有 characters 时 JOIN Prisma 隐式多对多关联表（表名按字母序 _AlbumToCharacter，A=Album id, B= Character id）
  const from = hasCharacters
    ? '"Album" ct JOIN "_AlbumToCharacter" r ON r."A" = ct."id"'
    : '"Album" ct';

  // WHERE
  const conditions: Prisma.Sql[] = [];
  if (filter.q) {
    conditions.push(Prisma.sql`ct."title" ILIKE ${`%${filter.q}%`}`);
  }
  if (filter.isPublished !== undefined) {
    conditions.push(Prisma.sql`ct."isPublished" = ${filter.isPublished}`);
  }
  if (filter.characters) {
    const characterIds = Array.isArray(filter.characters)
      ? filter.characters
      : [filter.characters];
    conditions.push(
      Prisma.sql`EXISTS (SELECT 1 FROM "_AlbumToCharacter" WHERE "A" = ct."id" AND "B" = ANY(${characterIds}))`
    );
  }
  const whereClause =
    conditions.length > 0
      ? Prisma.sql`WHERE ${Prisma.join(conditions, " AND ")}`
      : Prisma.empty;

  // GROUP BY: characters 用关联表列（B = Character id）
  const groupByCols = group
    .map((f) => (f === "characters" ? 'r."B"' : `ct."${f}"`))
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
    return item as AlbumGroupResult<G>;
  });
}
