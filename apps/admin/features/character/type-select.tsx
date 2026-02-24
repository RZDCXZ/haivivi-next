"use client";

import { Select, type SelectProps } from "@repo/ui";

import { CHARACTER_TYPE_OPTIONS } from "./constants";

export type CharacterTypeSelectProps<TMultiple extends boolean = false> = Omit<
  SelectProps<string, TMultiple>,
  "options"
>;

export function CharacterTypeSelect<TMultiple extends boolean = false>({
  placeholder = "请选择类型",
  searchable = false,
  ...props
}: CharacterTypeSelectProps<TMultiple>) {
  return (
    <Select
      options={CHARACTER_TYPE_OPTIONS}
      placeholder={placeholder}
      searchable={searchable}
      {...props}
    />
  );
}
