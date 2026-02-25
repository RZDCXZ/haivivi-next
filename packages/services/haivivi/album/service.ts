import { db, Prisma } from "@repo/db";

import type {
  Album,
  AlbumFilter,
  AlbumGroupField,
  AlbumGroupResult,
  AlbumInclude,
  AlbumReturn,
  AlbumsOptions,
  ListAlbumsQuery,
} from "./types";

/**
 * 专辑服务
 *
 * CRUD 与分页列表，仅做数据访问，入参校验由上层（Actions）负责。
 */

function buildWhereClause(filter: AlbumFilter): Prisma.AlbumWhereInput {
  const { q, isPublished, characters } = filter;
  return {
    ...(q && {
      title: { contains: q, mode: "insensitive" as const },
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

function buildInclude(include?: AlbumInclude): Prisma.AlbumInclude | undefined {
  const prismaInclude: Prisma.AlbumInclude = {};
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
 * 分页查询专辑列表
 *
 * 支持标题关键词筛选，按创建时间倒序。
 * 通过 options.include 动态加载关联。
 *
 * @param query - 分页（page, size）与筛选条件，默认 page=0, size=10
 * @param options - 可选，include 关联
 * @returns 当前页的专辑列表
 */
export async function listAlbums<
  I extends AlbumInclude | undefined = undefined,
>(
  query: ListAlbumsQuery = {},
  options: AlbumsOptions<I> = {} as AlbumsOptions<I>
): Promise<AlbumReturn<I>[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  const rows = await db.album.findMany({
    where: buildWhereClause(filter),
    include: buildInclude(options.include),
    orderBy: { createdAt: "desc" },
    skip,
    take: size,
  });

  return rows as AlbumReturn<I>[];
}

/**
 * 统计专辑总数
 *
 * 符合筛选条件的记录数，用于分页总条数。
 *
 * @param filter - 与 listAlbums 相同的筛选条件（不含 page/size）
 * @returns 总记录数
 */
export async function countAlbums(filter: AlbumFilter = {}): Promise<number> {
  return await db.album.count({
    where: buildWhereClause(filter),
  });
}

/**
 * 获取全部专辑（供筛选下拉使用）
 */
export async function listAllAlbums(): Promise<
  { id: string; title: string }[]
> {
  return await db.album.findMany({
    select: { id: true, title: true },
    orderBy: { title: "asc" },
  });
}

/**
 * 按 ID 查询单个专辑
 *
 * @param id - 专辑主键
 * @param options - 可选，include 关联
 * @returns 专辑，不存在时为 null
 */
export async function getAlbum<I extends AlbumInclude | undefined = undefined>(
  id: string,
  options: AlbumsOptions<I> = {} as AlbumsOptions<I>
): Promise<AlbumReturn<I> | null> {
  const row = await db.album.findUnique({
    where: { id },
    include: buildInclude(options.include),
  });

  return (row as AlbumReturn<I>) ?? null;
}

/**
 * 按 ID 删除专辑
 *
 * @param id - 专辑主键
 * @returns 被删除前的记录
 */
export function deleteAlbum(id: string): Promise<Album> {
  return db.album.delete({ where: { id } });
}

/**
 * 专辑聚合查询（供 countFacets 使用）
 *
 * 采用 raw SQL，原因：
 * 1. characters 是多对多关联，需 JOIN 隐式关联表展开后按单个 character ID 分组
 * 2. Prisma groupBy 仅支持标量字段，无法对关联字段聚合
 */
const columnMap: Record<string, string> = {
  isPublished: "is_published",
};

const toCol = (f: string) => columnMap[f] ?? f;

export async function groupAlbums<G extends AlbumGroupField>(
  group: [G, ...G[]],
  filter: AlbumFilter = {}
): Promise<AlbumGroupResult<G>[]> {
  const hasCharacters = group.includes("characters" as G);

  const selectCols = group
    .map((f) =>
      f === "characters"
        ? 'r."B" AS "characters"'
        : `ct."${toCol(f)}" AS "${f}"`
    )
    .join(", ");

  const from = hasCharacters
    ? '"Album" ct JOIN "_AlbumToCharacter" r ON r."A" = ct."id"'
    : '"Album" ct';

  const conditions: Prisma.Sql[] = [];
  if (filter.q) {
    conditions.push(Prisma.sql`ct."title" ILIKE ${`%${filter.q}%`}`);
  }
  if (filter.isPublished !== undefined) {
    conditions.push(Prisma.sql`ct."is_published" = ${filter.isPublished}`);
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

  const groupByCols = group
    .map((f) => (f === "characters" ? 'r."B"' : `ct."${toCol(f)}"`))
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
