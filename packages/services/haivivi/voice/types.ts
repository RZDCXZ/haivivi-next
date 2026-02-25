import type { Character, TtsModel, Voice } from "@repo/db";
import { VoiceStatus } from "@repo/db";

import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * Voice 声音 - Prisma re-exports
 * -----------------------------------------------------------------------------------------------*/

export type { Voice, TtsModel };
export { VoiceStatus };

/** 创建时必填的字段（非 nullable、无 @default） */
type VoiceRequiredCreateFields = "name" | "showcase" | "originalAudio";

/**
 * 创建声音入参
 *
 * 仅 name、showcase 必填，其余字段（nullable 或有默认值）均可选。
 */
export type CreateVoiceInput = Pick<Voice, VoiceRequiredCreateFields> &
  Partial<
    Omit<Voice, "id" | "createdAt" | "updatedAt" | VoiceRequiredCreateFields>
  >;

/**
 * 更新声音入参
 *
 * 字段均可选。
 */
export type UpdateVoiceInput = Partial<CreateVoiceInput>;

/**
 * 列表/统计筛选条件
 *
 * 用于 listVoices、countVoices 的 where。
 */
export type VoiceFilter = {
  /** 名称关键词，模糊匹配（不区分大小写） */
  q?: string;
  /** 是否上架 */
  published?: boolean;
  /** 按角色 ID 筛选，支持单个或数组 */
  characterId?: string | string[];
};

/* -------------------------------------------------------------------------------------------------
 * Voice 声音 - 动态 Include
 * -----------------------------------------------------------------------------------------------*/

/** 声音可包含的关联 */
export type VoiceInclude = {
  character?: boolean;
  ttsModel?: boolean;
};

/** 声音关联实体映射 */
export type VoiceRelations = {
  character: Character | null;
  ttsModel: TtsModel | null;
};

/** 根据 VoiceInclude 提取关联字段 */
type PickRelations<I extends VoiceInclude | undefined> = I extends VoiceInclude
  ? {
      [K in keyof VoiceRelations as I[K & keyof I] extends true
        ? K
        : never]: VoiceRelations[K];
    }
  : unknown;

/** 根据 include 推断声音返回类型 */
export type VoiceReturn<I extends VoiceInclude | undefined = undefined> =
  Voice & PickRelations<I>;

/** listVoices / getVoice 共用的 options */
export type VoicesOptions<I extends VoiceInclude | undefined = undefined> = {
  include?: I;
};

/**
 * 列表查询参数
 *
 * 分页（Query） + VoiceFilter。
 */
export type ListVoicesQuery = Query<VoiceFilter>;
