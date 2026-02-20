import { booleanish } from "@repo/ui/components/data-table/helper";
import { z } from "zod";

/**
 * 小塑像搜索参数 Schema
 */
export const searchSchema = z.object({
  page: z.coerce.number().default(0),
  size: z.coerce.number().default(10),
  q: z.string().optional(),
  isBuiltin: booleanish,
  characterId: z.union([z.string(), z.array(z.string())]).optional(),
});

export type SearchInput = Partial<z.input<typeof searchSchema>>;

/** 更多筛选抽屉内表单的 schema（仅 q、characterId） */
export const moreFilterSchema = z.object({
  q: z.string().optional(),
  characterId: z.union([z.string(), z.array(z.string())]).optional(),
});
