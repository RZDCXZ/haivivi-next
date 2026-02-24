import { db } from "@repo/db";

import type { PodcastOption } from "./types";

/** 获取全部播客（供筛选下拉使用） */
export async function listAllPodcasts(): Promise<PodcastOption[]> {
  return await db.podcast.findMany({
    select: { id: true, title: true },
    orderBy: { title: "asc" },
  });
}
