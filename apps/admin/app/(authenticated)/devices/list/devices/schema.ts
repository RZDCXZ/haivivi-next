import { z } from "zod";

const multiStringSchema = z
  .union([z.string(), z.array(z.string())])
  .transform((value) => (Array.isArray(value) ? value : [value]))
  .optional();

const activeAtSchema = z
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

const deviceStateSchema = z.enum([
  "SHUTTING_DOWN",
  "SLEEPING",
  "RESETTING",
  "READY",
  "RECORDING",
  "WATTING_RESPONSE",
  "PLAYING_AUDIO",
  "IN_CALL",
]);

const deviceStockStateSchema = z.enum(["IN_STOCK", "STOCK_OUT"]);

const deviceSaleStateSchema = z.enum([
  "UNSPECIFIED",
  "WAITING",
  "SHIPPED",
  "RETURNED",
  "DESTROYED",
]);

const multiStateSchema = z
  .union([deviceStateSchema, z.array(deviceStateSchema)])
  .transform((value) => (Array.isArray(value) ? value : [value]))
  .optional();

const multiStockStateSchema = z
  .union([deviceStockStateSchema, z.array(deviceStockStateSchema)])
  .transform((value) => (Array.isArray(value) ? value : [value]))
  .optional();

const multiSaleStateSchema = z
  .union([deviceSaleStateSchema, z.array(deviceSaleStateSchema)])
  .transform((value) => (Array.isArray(value) ? value : [value]))
  .optional();

/** 搜索参数 */
export const searchSchema = z.object({
  page: z.coerce.number().default(0),
  size: z.coerce.number().default(10),
  q: z.string().optional(),
  sku: z.string().optional(),
  sn: z.string().optional(),
  salesOrderNo: z.string().optional(),
  imei: z.string().optional(),
  state: multiStateSchema,
  activateCity: multiStringSchema,
  activeAt: activeAtSchema,
  mfr: multiStringSchema,
  seller: multiStringSchema,
  stockState: multiStockStateSchema,
  saleState: multiSaleStateSchema,
});

export type SearchInput = Partial<z.input<typeof searchSchema>>;
