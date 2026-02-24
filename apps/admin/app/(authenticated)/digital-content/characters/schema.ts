import { booleanish } from "@repo/ui/components/data-table/helper";
import { z } from "zod";

/** nullish → undefined：接受 null 输入，输出时统一转为 undefined */
const nullToUndefined = <T>(v: T | null | undefined): T | undefined =>
  v ?? undefined;

/** nullish → string[]：URL 参数可能是单个 string 或 string[]，统一转为数组 */
const toArrayOrUndefined = (
  v: string | string[] | null | undefined
): string[] | undefined => {
  if (v === null || v === undefined) {
    return;
  }
  return Array.isArray(v) ? v : [v];
};

export const searchSchema = z.object({
  page: z.coerce.number().default(0),
  size: z.coerce.number().default(10),
  q: z.string().optional(),
  type: z
    .union([z.enum(["IP", "CUSTOM"]), z.array(z.enum(["IP", "CUSTOM"]))])
    .nullish()
    .transform(nullToUndefined),
  isPublished: booleanish,
  isBuiltin: booleanish,
  chatTopicIds: z
    .union([z.string(), z.array(z.string())])
    .nullish()
    .transform(toArrayOrUndefined),
  albumIds: z
    .union([z.string(), z.array(z.string())])
    .nullish()
    .transform(toArrayOrUndefined),
  podcastIds: z
    .union([z.string(), z.array(z.string())])
    .nullish()
    .transform(toArrayOrUndefined),
});

export type SearchInput = Partial<z.input<typeof searchSchema>>;
