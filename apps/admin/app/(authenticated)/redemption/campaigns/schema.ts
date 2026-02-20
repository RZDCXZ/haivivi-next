import { z } from "zod";

/**
 * 促销（Campaign）搜索参数 Schema
 */

/** 搜索参数 */
export const searchSchema = z.object({
  page: z.coerce.number().default(0),
  size: z.coerce.number().default(10),
  q: z.string().optional(),
  type: z.union([z.string(), z.array(z.string())]).optional(),
  gtmTag: z.union([z.string(), z.array(z.string())]).optional(),
});

export type SearchInput = Partial<z.input<typeof searchSchema>>;
