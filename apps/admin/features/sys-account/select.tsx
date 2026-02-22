"use client";

import { Select, type SelectProps } from "@repo/ui/components/select";

import { ACTIVE_OPTIONS, ROLE_OPTIONS } from "./constants";

export type RoleSelectProps = Omit<
  SelectProps<string, true>,
  "options" | "multiple"
>;

export function RoleSelect({
  placeholder = "请选择角色",
  ...props
}: RoleSelectProps) {
  return (
    <Select
      multiple
      options={ROLE_OPTIONS}
      placeholder={placeholder}
      searchable={false}
      {...props}
    />
  );
}

export type ActiveSelectProps = Omit<SelectProps<boolean>, "options">;

export function ActiveSelect({
  placeholder = "请选择状态",
  ...props
}: ActiveSelectProps) {
  return (
    <Select
      options={ACTIVE_OPTIONS}
      placeholder={placeholder}
      searchable={false}
      {...props}
    />
  );
}
