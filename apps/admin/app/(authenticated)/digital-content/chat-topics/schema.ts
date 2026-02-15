import { z } from "zod";

/** 字符串或布尔值 → 统一转为 boolean */
const booleanish = z
  .union([
    z.boolean(),
    z.enum(["true", "false"]).transform((v) => v === "true"),
  ])
  .optional();

/** 搜索参数 */
export const searchSchema = z.object({
  page: z.coerce.number().default(0),
  size: z.coerce.number().default(10),
  q: z.string().optional(),
  isBuiltin: booleanish,
  isPublished: booleanish,
  roles: z.union([z.string(), z.array(z.string())]).optional(),
});

export type SearchInput = Partial<z.input<typeof searchSchema>>;
