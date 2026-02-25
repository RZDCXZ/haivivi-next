import type { VoiceReturn } from "@repo/services/haivivi";

/** 声音列表页数据项 */
export type VoiceListItem = VoiceReturn<{ character: true; ttsModel: true }>;
