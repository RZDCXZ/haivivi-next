"use client";

import type { NotificationStatus } from "@repo/services/haivivi";
import { Select, type SelectProps } from "@repo/ui/components/select";

import { statusOptions } from "./constants";

export type StatusSelectProps = Omit<
  SelectProps<NotificationStatus>,
  "options"
>;

export function StatusSelect({
  placeholder = "请选择状态",
  ...props
}: StatusSelectProps) {
  return (
    <Select
      options={statusOptions}
      placeholder={placeholder}
      searchable={false}
      {...props}
    />
  );
}
