"use client";

import type { NotificationStatus } from "@repo/services/haivivi";
import { Select, type SelectProps } from "@repo/ui/components/select";

import { statusOptions } from "./constants";

export type NotiStatusSelectProps = Omit<
  SelectProps<NotificationStatus>,
  "options"
>;

export function NotiStatusSelect({
  placeholder = "请选择状态",
  ...props
}: NotiStatusSelectProps) {
  return (
    <Select
      options={statusOptions}
      placeholder={placeholder}
      searchable={false}
      {...props}
    />
  );
}
