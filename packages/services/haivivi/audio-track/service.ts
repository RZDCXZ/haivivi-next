import { db, Prisma } from "@repo/db";

import type {
  AudioTrack,
  AudioTrackFilter,
  AudioTrackGroupField,
  AudioTrackGroupResult,
  AudioTrackInclude,
  AudioTrackWithIncludes,
  CreateAudioTrackInput,
  ListAudioTracksQuery,
  UpdateAudioTrackInput,
} from "./types";

/**
 * AudioTrack 服务函数
 */

const buildWhereClause = ({ q, tags, isPublished }: AudioTrackFilter) => ({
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
});

/** 获取曲库列表 */
export async function listAudioTracks<
  I extends AudioTrackInclude | undefined = undefined,
>(
  query: ListAudioTracksQuery<I> = {} as ListAudioTracksQuery<I>
): Promise<AudioTrackWithIncludes<I>[]> {
  const { page = 0, size = 10, include, ...filter } = query;
  const skip = page * size;

  const tracks = await db.audioTrack.findMany({
    where: buildWhereClause(filter as AudioTrackFilter),
    orderBy: [{ updatedAt: "desc" }, { id: "asc" }],
    skip,
    take: size,
  });

  if (!include?.albums) {
    return tracks as AudioTrackWithIncludes<I>[];
  }

  const trackIds = tracks.map((t) => t.id);
  const albums = await db.album.findMany({
    where: { audioTracks: { hasSome: trackIds } },
  });

  return tracks.map((track) => ({
    ...track,
    albums: albums.filter((a) => a.audioTracks.includes(track.id)),
  })) as AudioTrackWithIncludes<I>[];
}

/** 获取曲库列表总数 */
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
export async function groupAudioTracks<G extends AudioTrackGroupField>(
  group: [G, ...G[]],
  filter: AudioTrackFilter = {}
): Promise<AudioTrackGroupResult<G>[]> {
  const hasTags = group.includes("tags" as G);

  const selectCols = group
    .map((f) => (f === "tags" ? 'tag AS "tags"' : `"${f}"`))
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
    conditions.push(Prisma.sql`"isPublished" = ${filter.isPublished}`);
  }
  const whereClause =
    conditions.length > 0
      ? Prisma.sql`WHERE ${Prisma.join(conditions, " AND ")}`
      : Prisma.empty;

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
    return item as AudioTrackGroupResult<G>;
  });
}

/** 获取单个曲目 */
export async function getAudioTrack(id: string): Promise<AudioTrack | null> {
  return await db.audioTrack.findUnique({
    where: { id },
  });
}

/** 创建曲目 */
export async function createAudioTrack(
  data: CreateAudioTrackInput
): Promise<AudioTrack> {
  return await db.audioTrack.create({ data });
}

/** 更新曲目 */
export async function updateAudioTrack(
  id: string,
  data: UpdateAudioTrackInput
): Promise<AudioTrack> {
  return await db.audioTrack.update({
    where: { id },
    data,
  });
}

/** 删除曲目 */
export async function deleteAudioTrack(id: string): Promise<AudioTrack> {
  return await db.audioTrack.delete({
    where: { id },
  });
}
