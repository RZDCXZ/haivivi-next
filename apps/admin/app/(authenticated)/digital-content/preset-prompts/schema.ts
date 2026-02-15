import { z } from "zod";

/**
 * PresetPrompt 输入验证 Schema
 */

/** 提示词表单 */
export const promptSchema = z.object({
  title: z.string().min(1, "标题不能为空"),
  content: z.string().min(1, "内容不能为空"),
});

/** 搜索参数 */
export const searchSchema = z.object({
  page: z.coerce.number().default(0),
  size: z.coerce.number().default(10),
  q: z.string().optional(),
});

export type SearchInput = Partial<z.input<typeof searchSchema>>;
