"use client";

import { DataTableFacetedFilter } from "@repo/next-table";
import type { Column } from "@tanstack/react-table";

import { CHARACTER_TYPE_OPTIONS } from "./constants";

type CharacterTypeFacetedFilterProps<TData, TValue> = {
  column?: Column<TData, TValue>;
};

export function CharacterTypeFacetedFilter<TData, TValue>({
  column,
}: CharacterTypeFacetedFilterProps<TData, TValue>) {
  return (
    <DataTableFacetedFilter
      column={column}
      multiple
      options={CHARACTER_TYPE_OPTIONS}
      title="类型"
    />
  );
}
