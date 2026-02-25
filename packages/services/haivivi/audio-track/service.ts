import { db, Prisma } from "@repo/db";

import type {
  AudioTrack,
  AudioTrackFilter,
  AudioTrackGroupField,
  AudioTrackGroupResult,
  AudioTrackInclude,
  AudioTrackReturn,
  AudioTracksOptions,
  CreateAudioTrackInput,
  ListAudioTracksQuery,
  UpdateAudioTrackInput,
} from "./types";

/**
 * 曲库服务
 *
 * CRUD 与分页列表，仅做数据访问，入参校验由上层（Actions）负责。
 */

function buildWhereClause(
  filter: AudioTrackFilter
): Prisma.AudioTrackWhereInput {
  const { q, tags, isPublished } = filter;
  return {
    ...(q && {
      OR: [
        { title: { contains: q, mode: "insensitive" as const } },
        { artist: { contains: q, mode: "insensitive" as const } },
      ],
    }),
    ...(tags &&
      tags.length > 0 && {
        tags: { hasSome: tags },
      }),
    ...(isPublished !== undefined && { isPublished }),
  };
}

/**
 * 分页查询曲目列表
 *
 * AudioTrack 无 Prisma 关联。albums 通过 Album.audioTracks (String[])
 * 反向手动查询实现。
 *
 * @param query - 分页（page, size）与筛选条件，默认 page=0, size=10
 * @param options - 可选，include 关联（albums 为虚拟 include）
 * @returns 当前页的曲目列表
 */
export async function listAudioTracks<
  I extends AudioTrackInclude | undefined = undefined,
>(
  query: ListAudioTracksQuery = {},
  options: AudioTracksOptions<I> = {} as AudioTracksOptions<I>
): Promise<AudioTrackReturn<I>[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  const tracks = await db.audioTrack.findMany({
    where: buildWhereClause(filter),
    orderBy: [{ createdAt: "desc" }, { id: "asc" }],
    skip,
    take: size,
  });

  if (!options.include?.albums) {
    return tracks as AudioTrackReturn<I>[];
  }

  const trackIds = tracks.map((t) => t.id);
  const albums = await db.album.findMany({
    where: { audioTracks: { hasSome: trackIds } },
  });

  return tracks.map((track) => ({
    ...track,
    albums: albums.filter((a) => a.audioTracks.includes(track.id)),
  })) as unknown as AudioTrackReturn<I>[];
}

/**
 * 统计曲目总数
 *
 * @param filter - 筛选条件（不含 page/size）
 * @returns 总记录数
 */
export async function countAudioTracks(
  filter: AudioTrackFilter = {}
): Promise<number> {
  return await db.audioTrack.count({
    where: buildWhereClause(filter),
  });
}

/**
 * 曲库聚合查询（tags 需 UNNEST，用 raw SQL）
 */
const columnMap: Record<string, string> = {
  isPublished: "is_published",
};

const toCol = (f: string) => columnMap[f] ?? f;

export async function groupAudioTracks<G extends AudioTrackGroupField>(
  group: [G, ...G[]],
  filter: AudioTrackFilter = {}
): Promise<AudioTrackGroupResult<G>[]> {
  const hasTags = group.includes("tags" as G);

  const selectCols = group
    .map((f) => (f === "tags" ? 'tag AS "tags"' : `"${toCol(f)}" AS "${f}"`))
    .join(", ");

  const from = hasTags
    ? '"AudioTrack", LATERAL UNNEST(tags) AS tag'
    : '"AudioTrack"';

  const conditions: Prisma.Sql[] = [];
  if (filter.q) {
    conditions.push(
      Prisma.sql`("title" ILIKE ${`%${filter.q}%`} OR "artist" ILIKE ${`%${filter.q}%`})`
    );
  }
  if (filter.tags && filter.tags.length > 0) {
    conditions.push(Prisma.sql`tags && ${filter.tags}`);
  }
  if (filter.isPublished !== undefined) {
    conditions.push(Prisma.sql`"is_published" = ${filter.isPublished}`);
  }
  const whereClause =
    conditions.length > 0
      ? Prisma.sql`WHERE ${Prisma.join(conditions, " AND ")}`
      : Prisma.empty;

  const groupByCols = group
    .map((f) => (f === "tags" ? "tag" : `"${toCol(f)}"`))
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
    return item as AudioTrackGroupResult<G>;
  });
}

/**
 * 按 ID 查询单个曲目
 *
 * @param id - 曲目主键
 * @returns 曲目，不存在时为 null
 */
export async function getAudioTrack(id: string): Promise<AudioTrack | null> {
  return await db.audioTrack.findUnique({ where: { id } });
}

/**
 * 创建曲目
 *
 * @param data - 创建所需字段
 * @returns 创建后的完整记录
 */
export function createAudioTrack(
  data: CreateAudioTrackInput
): Promise<AudioTrack> {
  return db.audioTrack.create({ data });
}

/**
 * 更新曲目
 *
 * @param id - 曲目主键
 * @param data - 待更新字段（部分即可）
 * @returns 更新后的完整记录
 */
export function updateAudioTrack(
  id: string,
  data: UpdateAudioTrackInput
): Promise<AudioTrack> {
  return db.audioTrack.update({ where: { id }, data });
}

/**
 * 删除曲目
 *
 * @param id - 曲目主键
 * @returns 被删除前的记录
 */
export function deleteAudioTrack(id: string): Promise<AudioTrack> {
  return db.audioTrack.delete({ where: { id } });
}
