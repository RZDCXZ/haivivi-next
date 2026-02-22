import { ymdhms } from "@repo/lib/lang";

export function formatDateTime(
  value: Date | string | null | undefined,
  format = ymdhms
): string | undefined {
  if (!value) {
    return;
  }

  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) {
    return;
  }

  return format(date);
}
