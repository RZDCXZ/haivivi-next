import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * Voice 声音
 * -----------------------------------------------------------------------------------------------*/

export type VoiceStatus = "PENDING" | "GENERATING" | "READY" | "ERROR";

/** 关联角色（列表/详情中带出） */
export type VoiceCharacter = {
  id: string;
  name: string;
  isPublished: boolean;
};

/** TTS 模型（Voice.ttsModelId 引用，列表/详情中带出 ttsModel） */
export type TtsModel = {
  id: string;
  name: string;
  vendor: string;
  driver: string;
  parameter: string;
  createdAt: Date;
  updatedAt: Date;
};

/** 声音提示词（与 platform-core VoicePrompts 对齐） */
export type VoicePrompts = {
  hello?: string;
};

/** 声音 */
export type Voice = {
  id: string;
  avatar: string | null;
  name: string;
  voicer: string | null;
  parameter: string | null;
  showcase: string;
  showcaseAudio: string | null;
  showcaseAudioDurationMilliSec: number | null;
  showcaseAudioWaveSamples: number[] | null;
  voicePrompts: VoicePrompts | null;
  authorName: string | null;
  authorAvatarUrl: string | null;
  originalVoice: string | null;
  externalModelId: string | null;
  characterId: string | null;
  character?: VoiceCharacter | null;
  published: boolean;
  status: VoiceStatus;
  statusMessage: string | null;
  displayOrder: number;
  ttsModelId: string | null;
  ttsModel?: TtsModel | null;
  createdAt: Date;
  updatedAt: Date;
};

/** 创建声音输入 */
export type CreateVoiceInput = {
  name: string;
  showcase: string;
  avatar?: string | null;
  voicer?: string | null;
  parameter?: string | null;
  showcaseAudio?: string | null;
  showcaseAudioDurationMilliSec?: number | null;
  showcaseAudioWaveSamples?: number[] | null;
  voicePrompts?: VoicePrompts | null;
  authorName?: string | null;
  authorAvatarUrl?: string | null;
  originalVoice?: string | null;
  externalModelId?: string | null;
  characterId?: string | null;
  ttsModelId?: string | null;
  published?: boolean;
  status?: VoiceStatus;
  statusMessage?: string | null;
  displayOrder?: number;
};

/** 更新声音输入 */
export type UpdateVoiceInput = Partial<CreateVoiceInput>;

/** 声音筛选条件 */
export type VoiceFilter = {
  q?: string;
  published?: boolean;
  characterId?: string | string[];
};

/** 声音列表查询参数 */
export type ListVoicesQuery = Query<VoiceFilter>;
