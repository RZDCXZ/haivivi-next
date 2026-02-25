import type { AlbumReturn } from "@repo/services/haivivi";

/** 专辑列表页数据项 */
export type AlbumListItem = AlbumReturn<{ characters: true }>;
