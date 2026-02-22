"use client";

import { Select, type SelectProps } from "@repo/ui/components/select";
import { useMemo } from "react";

import { useAllCharacters } from "./hook";

export type CharacterSelectProps<TMultiple extends boolean = false> = Omit<
  SelectProps<string, TMultiple>,
  "options"
> & {
  /** 可选：角色 ID → 统计数字，用于在选项后展示「名称 (数量)」 */
  counts?: Map<string, number>;
};

export function CharacterSelect<TMultiple extends boolean = false>({
  multiple,
  value,
  onChange,
  placeholder = "请选择角色",
  counts,
  searchable = false,
  ...props
}: CharacterSelectProps<TMultiple>) {
  const { data, isLoading } = useAllCharacters();

  const options = useMemo(() => {
    if (!data) {
      return [];
    }
    return data.map((c) => {
      const count = counts?.get(c.id);
      const label = count !== undefined ? `${c.name} (${count})` : c.name;
      return {
        key: c.id,
        label,
        value: c.id,
      };
    });
  }, [data, counts]);

  return (
    <Select
      loading={isLoading}
      multiple={multiple}
      onChange={onChange}
      options={options}
      placeholder={placeholder}
      searchable={searchable}
      value={value}
      {...props}
    />
  );
}
