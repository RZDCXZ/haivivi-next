import { db, Prisma } from "@repo/db";

import type {
  CreateSongInput,
  ListSongsQuery,
  Song,
  SongFilter,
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
export async function listSongs(query: ListSongsQuery = {}): Promise<Song[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  const songs = await db.song.findMany({
    where: buildWhereClause(filter),
    orderBy: [{ updatedAt: "desc" }, { id: "asc" }],
    skip,
    take: size,
  });

  return songs;
}

/** 获取曲库列表总数 */
export async function countSongs(filter: SongFilter = {}): Promise<number> {
  return await db.song.count({
    where: buildWhereClause(filter),
  });
}

/** 曲库聚合查询（供 countFacets 使用） */
export async function groupSongs(query: { group: [string] } & SongFilter) {
  const { group, ...filter } = query;
  const field = group[0];

  // tags 是 Postgres 数组字段，需要 UNNEST 展开后聚合
  if (field === "tags") {
    return groupSongsByTags(filter);
  }

  // 标量字段直接用 Prisma groupBy
  const validFields = Object.values(Prisma.SongScalarFieldEnum);
  if (!validFields.includes(field as Prisma.SongScalarFieldEnum)) {
    throw new Error(`Invalid group field: ${field}`);
  }
  const scalarField = field as Prisma.SongScalarFieldEnum;
  const where = buildWhereClause(filter);
  const results = await db.song.groupBy({
    by: [scalarField],
    where,
    _count: true,
  });

  return results.map((r) => ({
    [field]: r[scalarField as keyof typeof r],
    count: r._count as number,
  }));
}

/** tags 字段聚合：UNNEST + 全量标签补 0 */
async function groupSongsByTags(filter: SongFilter) {
  const conditions: Prisma.Sql[] = [];
  if (filter.q) {
    conditions.push(
      Prisma.sql`("title" ILIKE ${`%${filter.q}%`} OR "author" ILIKE ${`%${filter.q}%`})`
    );
  }
  if (filter.status) {
    conditions.push(Prisma.sql`"status" = ${filter.status}::"ShelfStatus"`);
  }

  const whereClause =
    conditions.length > 0
      ? Prisma.sql`WHERE ${Prisma.join(conditions, " AND ")}`
      : Prisma.empty;

  // 并行获取：全量标签 + 当前筛选下的计数
  const [allTags, counts] = await Promise.all([
    db.$queryRaw<{ tag: string }[]>`
      SELECT DISTINCT UNNEST(tags) AS tag FROM "Song" ORDER BY tag
    `,
    db.$queryRaw<{ tag: string; count: bigint }[]>`
      SELECT tag, COUNT(*) as count
      FROM "Song", LATERAL UNNEST(tags) AS tag
      ${whereClause}
      GROUP BY tag
    `,
  ]);

  const countMap = new Map(counts.map((r) => [r.tag, Number(r.count)]));

  // 全量标签为基准，缺失的补 0
  return allTags.map((r) => ({
    tags: r.tag,
    count: countMap.get(r.tag) ?? 0,
  }));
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
