import { z } from "zod";

const dateRangeSchema = z
  .union([
    z
      .string()
      .transform((v) => v.split(",").filter(Boolean))
      .pipe(z.array(z.string()).length(2))
      .transform(
        ([from, to]) => [new Date(from), new Date(to)] as [Date, Date]
      ),
    z
      .array(z.string())
      .length(2)
      .transform(
        ([from, to]) => [new Date(from), new Date(to)] as [Date, Date]
      ),
    z.tuple([z.date(), z.date()]),
  ])
  .optional();

/** 搜索参数 */
export const searchSchema = z.object({
  page: z.coerce.number().default(0),
  size: z.coerce.number().default(10),
  q: z.string().optional(),
  status: z.enum(["DRAFT", "SCHEDULED", "SENT"]).optional(),
  sentAt: dateRangeSchema,
});

export type SearchInput = Partial<z.input<typeof searchSchema>>;
