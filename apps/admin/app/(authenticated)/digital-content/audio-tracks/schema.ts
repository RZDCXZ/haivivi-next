import { booleanish } from "@repo/ui/components/data-table/helper";
import { z } from "zod";

/**
 * AudioTrack 输入验证 Schema
 *
 * 用于 Server Actions 中验证用户输入
 */

/** 曲目表单（创建 / 更新共用） */
export const audioTrackSchema = z.object({
  title: z.string().min(1, "名称不能为空"),
  tags: z.array(z.string()).default([]),
  artist: z.string().min(1, "作者不能为空"),
  isPublished: z.boolean().default(true),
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
  isPublished: booleanish,
});

export type SearchInput = Partial<z.input<typeof searchSchema>>;
