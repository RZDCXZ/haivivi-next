import type { Query } from "../../base/types";

/* -------------------------------------------------------------------------------------------------
 * PresetPrompt 预设提示词
 * -----------------------------------------------------------------------------------------------*/

/** 预设提示词 */
export type PresetPrompt = {
  id: string;
  title: string; // 标题
  content: string; // 内容
  createdAt: Date; // 创建时间
  updatedAt: Date; // 更新时间
};

/** 创建预设提示词输入 */
export type CreatePresetPromptInput = Omit<
  PresetPrompt,
  "id" | "createdAt" | "updatedAt"
>;

/** 更新预设提示词输入 */
export type UpdatePresetPromptInput = Partial<CreatePresetPromptInput>;

/** 预设提示词筛选条件 */
export type PresetPromptFilter = {
  search?: string; // 搜索关键词
};

/** 预设提示词列表查询参数 */
export type ListPresetPromptsQuery = Query<PresetPromptFilter>;
