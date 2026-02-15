import { z } from "zod";

/**
 * Tag 输入验证 Schema
 */

const hexColorRegex = /^#[\dA-Fa-f]{6}$/;

/** 标签表单 */
export const tagSchema = z.object({
  name: z
    .string()
    .min(1, "标签名称不能为空")
    .max(50, "标签名称不能超过50个字符"),
  color: z
    .string()
    .regex(hexColorRegex, "颜色格式必须为 HEX 格式（如 #FF6B00）"),
});

/** 搜索参数 */
export const searchSchema = z.object({
  page: z.coerce.number().default(0),
  size: z.coerce.number().default(10),
  q: z.string().optional(),
});

export type SearchInput = Partial<z.input<typeof searchSchema>>;
