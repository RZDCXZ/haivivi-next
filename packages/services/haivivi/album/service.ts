import { db } from "@repo/db";

import type { Album } from "./types";

/**
 * Album 服务函数
 */

/** 获取所有专辑 */
export async function listAlbums(): Promise<Album[]> {
  return await db.album.findMany({
    orderBy: [{ updatedAt: "desc" }, { id: "asc" }],
  });
}

/**
 * 根据专辑列表统计每首曲目被多少专辑引用
 *
 * @returns Record<songId, count>
 */
export function buildAlbumCountMap(albums: Album[]): Record<string, number> {
  const countMap: Record<string, number> = {};

  for (const album of albums) {
    for (const songId of album.songs) {
      countMap[songId] = (countMap[songId] ?? 0) + 1;
    }
  }

  return countMap;
}
