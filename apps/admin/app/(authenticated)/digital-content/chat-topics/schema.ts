import { booleanish } from "@repo/ui/components/data-table/helper";
import { z } from "zod";

/** 搜索参数 */
export const searchSchema = z.object({
  page: z.coerce.number().default(0),
  size: z.coerce.number().default(10),
  q: z.string().optional(),
  isBuiltin: booleanish,
  isPublished: booleanish,
  characters: z.union([z.string(), z.array(z.string())]).optional(),
});

export type SearchInput = Partial<z.input<typeof searchSchema>>;
