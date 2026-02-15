import { z } from "zod";

/**
 * Tag 输入验证 Schema
 *
 * 用于 Server Actions 中验证用户输入
 */

const hexColorRegex = /^#[\dA-Fa-f]{6}$/;

/** 创建标签 */
export const createTagSchema = z.object({
  name: z
    .string()
    .min(1, "标签名称不能为空")
    .max(50, "标签名称不能超过50个字符"),
  color: z
    .string()
    .regex(hexColorRegex, "颜色格式必须为 HEX 格式（如 #FF6B00）"),
});

/** 更新标签 */
export const updateTagSchema = z.object({
  id: z.string(),
  name: z
    .string()
    .min(1, "标签名称不能为空")
    .max(50, "标签名称不能超过50个字符")
    .optional(),
  color: z
    .string()
    .regex(hexColorRegex, "颜色格式必须为 HEX 格式（如 #FF6B00）")
    .optional(),
});

/** 删除标签 */
export const deleteTagSchema = z.object({
  id: z.string(),
});

/** 搜索参数 */
export const searchSchema = z.object({
  page: z.coerce.number().default(0),
  size: z.coerce.number().default(10),
  q: z.string().optional(),
});

export type SearchInput = Partial<z.input<typeof searchSchema>>;
