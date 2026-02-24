import { booleanish } from "@repo/lib/zod-helper";
import { z } from "zod";

export const searchSchema = z.object({
  page: z.coerce.number().default(0),
  size: z.coerce.number().default(10),
  q: z.string().optional(),
  characters: z.union([z.string(), z.array(z.string())]).optional(),
  isPublished: booleanish,
});

export type SearchInput = Partial<z.input<typeof searchSchema>>;
