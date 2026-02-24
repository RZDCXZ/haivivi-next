import { z } from "zod";

const multiStringSchema = z
  .union([z.string(), z.array(z.string())])
  .transform((value) => (Array.isArray(value) ? value : [value]))
  .optional();

const dateRangeSchema = z
  .union([
    z
      .string()
      .transform((value) => value.split(",").filter(Boolean))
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
  campaignId: multiStringSchema,
  remark: z.string().optional(),
  sn: z.string().optional(),
  seller: multiStringSchema,
  mfr: multiStringSchema,
  expireAt: dateRangeSchema,
  createdAt: dateRangeSchema,
});

export type SearchInput = Partial<z.input<typeof searchSchema>>;
