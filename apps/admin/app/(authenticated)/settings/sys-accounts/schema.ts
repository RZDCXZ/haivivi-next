import { booleanish } from "@repo/lib/zod-helper";
import { baseSearchSchema } from "@repo/next-table";
import { z } from "zod";

export const searchSchema = baseSearchSchema.extend({
  roles: z.union([z.string(), z.array(z.string())]).optional(),
  active: booleanish,
});
