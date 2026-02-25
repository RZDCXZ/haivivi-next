import type { PodcastReturn } from "@repo/services/haivivi";

/** 播客列表页数据项 */
export type PodcastListItem = PodcastReturn<{ characters: true }>;
