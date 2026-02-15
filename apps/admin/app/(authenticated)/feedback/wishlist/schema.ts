import { z } from "zod";

/**
 * Wishlist 输入验证 Schema
 *
 * 定义搜索 Schema
 */

const createdAtSchema = z
  .union([
    z
      .string()
      .transform((v) => v.split(",").filter(Boolean))
      .pipe(z.array(z.string()).length(2)),
    z.array(z.string()).length(2),
  ])
  .optional();

/** 搜索参数 */
export const searchSchema = z.object({
  page: z.coerce.number().default(0),
  size: z.coerce.number().default(10),
  search: z.string().optional(),
  createdAt: createdAtSchema,
});

export type SearchInput = Partial<z.input<typeof searchSchema>>;
