import { baseSearchSchema, booleanish } from "@repo/ui/components/data-table";
import { z } from "zod";

export const searchSchema = baseSearchSchema.extend({
  roles: z.union([z.string(), z.array(z.string())]).optional(),
  active: booleanish,
});
