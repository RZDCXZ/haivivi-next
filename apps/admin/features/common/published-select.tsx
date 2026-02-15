"use client";

import { Select, type SelectProps } from "@repo/ui/components/select";

import { PUBLISHED_OPTIONS } from "./constants";

export type PublishedSelectProps = Omit<SelectProps<boolean>, "options">;

export function PublishedSelect({
  placeholder = "请选择上架状态",
  ...props
}: PublishedSelectProps) {
  return (
    <Select
      options={PUBLISHED_OPTIONS}
      placeholder={placeholder}
      searchable={false}
      {...props}
    />
  );
}
