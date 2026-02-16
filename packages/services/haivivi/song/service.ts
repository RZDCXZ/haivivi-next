import { db, Prisma } from "@repo/db";

import type {
  CreateSongInput,
  ListSongsQuery,
  Song,
  SongFilter,
  SongGroupField,
  SongGroupResult,
  SongInclude,
  SongWithIncludes,
  UpdateSongInput,
} from "./types";

/**
 * Song 服务函数
 *
 * 服务层只负责数据库操作，输入验证由业务层（Actions）处理
 */

const buildWhereClause = ({ q, tags, status }: SongFilter) => ({
  ...(q && {
    OR: [
      { title: { contains: q, mode: "insensitive" as const } },
      { author: { contains: q, mode: "insensitive" as const } },
    ],
  }),
  ...(tags &&
    tags.length > 0 && {
      tags: { hasSome: tags },
    }),
  ...(status && { status }),
});

/** 获取曲库列表 */
export async function listSongs<I extends SongInclude | undefined = undefined>(
  query: ListSongsQuery<I> = {} as ListSongsQuery<I>
): Promise<SongWithIncludes<I>[]> {
  const { page = 0, size = 10, include, ...filter } = query;
  const skip = page * size;

  const songs = await db.song.findMany({
    where: buildWhereClause(filter as SongFilter),
    orderBy: [{ updatedAt: "desc" }, { id: "asc" }],
    skip,
    take: size,
  });

  if (!include?.albums) {
    return songs as SongWithIncludes<I>[];
  }

  const songIds = songs.map((s) => s.id);
  const albums = await db.album.findMany({
    where: { songs: { hasSome: songIds } },
  });

  return songs.map((song) => ({
    ...song,
    albums: albums.filter((a) => a.songs.includes(song.id)),
  })) as SongWithIncludes<I>[];
}

/** 获取曲库列表总数 */
export async function countSongs(filter: SongFilter = {}): Promise<number> {
  return await db.song.count({
    where: buildWhereClause(filter),
  });
}

/**
 * 曲库聚合查询（供 countFacets 使用）
 *
 * 不使用 Prisma groupBy，原因：
 * 1. tags 是 Postgres 数组字段，需要 UNNEST 展开后按单个标签分组，
 *    Prisma groupBy 只能按整个数组值分组，无法实现此需求
 * 2. 统一用 raw SQL 处理所有字段，避免 tags 与标量字段走两套逻辑
 */
export async function groupSongs<G extends SongGroupField>(
  group: [G, ...G[]],
  filter: SongFilter = {}
): Promise<SongGroupResult<G>[]> {
  const hasTags = group.includes("tags" as G);

  // SELECT: tags 用 UNNEST 的别名 tag，其余用列名
  const selectCols = group
    .map((f) => (f === "tags" ? 'tag AS "tags"' : `"${f}"`))
    .join(", ");

  // FROM: 有 tags 时加 LATERAL UNNEST
  const from = hasTags ? '"Song", LATERAL UNNEST(tags) AS tag' : '"Song"';

  // WHERE
  const conditions: Prisma.Sql[] = [];
  if (filter.q) {
    conditions.push(
      Prisma.sql`("title" ILIKE ${`%${filter.q}%`} OR "author" ILIKE ${`%${filter.q}%`})`
    );
  }
  if (filter.tags && filter.tags.length > 0) {
    conditions.push(Prisma.sql`tags && ${filter.tags}`);
  }
  if (filter.status) {
    conditions.push(Prisma.sql`"status" = ${filter.status}::"ShelfStatus"`);
  }
  const whereClause =
    conditions.length > 0
      ? Prisma.sql`WHERE ${Prisma.join(conditions, " AND ")}`
      : Prisma.empty;

  // GROUP BY: tags 用别名 tag
  const groupByCols = group
    .map((f) => (f === "tags" ? "tag" : `"${f}"`))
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
    return item as SongGroupResult<G>;
  });
}

/** 获取单个曲目 */
export async function getSong(id: string): Promise<Song | null> {
  const song = await db.song.findUnique({
    where: { id },
  });

  return song;
}

/** 创建曲目 */
export async function createSong(data: CreateSongInput): Promise<Song> {
  const song = await db.song.create({ data });

  return song;
}

/** 更新曲目 */
export async function updateSong(
  id: string,
  data: UpdateSongInput
): Promise<Song> {
  const song = await db.song.update({
    where: { id },
    data,
  });

  return song;
}

/** 删除曲目 */
export async function deleteSong(id: string): Promise<Song> {
  const song = await db.song.delete({
    where: { id },
  });

  return song;
}
