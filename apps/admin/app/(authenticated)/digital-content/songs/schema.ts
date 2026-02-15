import { ShelfStatus } from "@repo/services/haivivi/common";
import { z } from "zod";

/**
 * Song 输入验证 Schema
 *
 * 用于 Server Actions 中验证用户输入
 */

/** 曲目表单（创建 / 更新共用） */
export const songSchema = z.object({
  title: z.string().min(1, "名称不能为空"),
  tags: z.array(z.string()).default([]),
  author: z.string().min(1, "作者不能为空"),
  status: z
    .enum([ShelfStatus.LIST, ShelfStatus.UNLIST])
    .default(ShelfStatus.LIST),
});

/** 搜索参数 */
export const searchSchema = z.object({
  page: z.coerce.number().default(0),
  size: z.coerce.number().default(10),
  q: z.string().optional(),
  tags: z
    .union([z.string(), z.array(z.string())])
    .transform((v) => (Array.isArray(v) ? v : [v]))
    .optional(),
  status: z.enum([ShelfStatus.LIST, ShelfStatus.UNLIST]).optional(),
});

export type SearchInput = Partial<z.input<typeof searchSchema>>;
