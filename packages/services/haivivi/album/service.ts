import { db } from "@repo/db";

import type { Album } from "./types";

/**
 * Album 专辑服务
 *
 * 提供专辑的列表查询与曲目引用统计，不包含单条 CRUD（按需在 admin 层扩展）。
 */

/**
 * 获取所有专辑
 *
 * 按更新时间倒序、id 正序返回，包含全部字段：title、description、cover、suitableAge、audioTracks 等
 */
export async function listAlbums(): Promise<Album[]> {
  return await db.album.findMany({
    orderBy: [{ updatedAt: "desc" }, { id: "asc" }],
  });
}

/**
 * 根据专辑列表统计每首曲目被多少专辑引用
 *
 * @param albums 专辑列表（通常来自 listAlbums）
 * @returns 曲目 ID 到引用次数的映射，用于展示「被 N 个专辑收录」等
 */
export function buildAlbumCountMap(albums: Album[]): Record<string, number> {
  const countMap: Record<string, number> = {};

  for (const album of albums) {
    for (const trackId of album.audioTracks) {
      countMap[trackId] = (countMap[trackId] ?? 0) + 1;
    }
  }

  return countMap;
}
