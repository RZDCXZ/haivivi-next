import { z } from "zod";

/**
 * PresetPrompt 输入验证 Schema
 *
 * 用于 Server Actions 中验证用户输入
 */

/** 创建提示词 */
export const createPromptSchema = z.object({
  title: z.string().min(1, "标题不能为空"),
  content: z.string().min(1, "内容不能为空"),
});

/** 更新提示词 */
export const updatePromptSchema = z.object({
  id: z.string(),
  title: z.string().min(1, "标题不能为空"),
  content: z.string().min(1, "内容不能为空"),
});

/** 删除提示词 */
export const deletePromptSchema = z.object({
  id: z.string(),
});

/** 搜索参数 */
export const searchSchema = z.object({
  page: z.coerce.number().default(0),
  size: z.coerce.number().default(10),
  q: z.string().optional(),
});

export type SearchInput = Partial<z.input<typeof searchSchema>>;
