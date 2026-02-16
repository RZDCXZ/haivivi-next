"use client";

import { Select, type SelectProps } from "@repo/ui/components/select";
import { useMemo } from "react";

import { useAllRoles } from "./hook";

export type RoleSelectProps<TMultiple extends boolean = false> = Omit<
  SelectProps<string, TMultiple>,
  "options"
>;

export function RoleSelect<TMultiple extends boolean = false>({
  multiple,
  value,
  onChange,
  placeholder = "请选择角色",
  ...props
}: RoleSelectProps<TMultiple>) {
  const { data, isLoading } = useAllRoles();

  const options = useMemo(() => {
    if (!data) {
      return [];
    }
    return data.map((r) => ({
      key: r.id,
      label: r.name,
      value: r.id,
    }));
  }, [data]);

  return (
    <Select
      loading={isLoading}
      multiple={multiple}
      onChange={onChange}
      options={options}
      placeholder={placeholder}
      searchable={false}
      value={value}
      {...props}
    />
  );
}
