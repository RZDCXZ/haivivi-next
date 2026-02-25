import type { PresetPrompt } from "@repo/db";

import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * PresetPrompt 预设提示词 - Prisma re-exports
 * -----------------------------------------------------------------------------------------------*/

export type { PresetPrompt };

/**
 * 创建预设提示词入参
 *
 * 不含 id、createdAt、updatedAt。
 */
export type CreatePresetPromptInput = Omit<
  PresetPrompt,
  "id" | "createdAt" | "updatedAt"
>;

/**
 * 更新预设提示词入参
 *
 * 字段均可选。
 */
export type UpdatePresetPromptInput = Partial<CreatePresetPromptInput>;

/**
 * 列表/统计筛选条件
 */
export type PresetPromptFilter = {
  /** 搜索关键词 */
  q?: string;
};

/**
 * 列表查询参数
 *
 * 分页（Query） + PresetPromptFilter。
 */
export type ListPresetPromptsQuery = Query<PresetPromptFilter>;
