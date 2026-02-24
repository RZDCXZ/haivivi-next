"use client";

import { DataTableFacetedFilter } from "@repo/next-table";
import type { Column } from "@tanstack/react-table";

import { ACTIVE_OPTIONS, ROLE_OPTIONS } from "./constants";

type RoleFacetedFilterProps<TData, TValue> = {
  column?: Column<TData, TValue>;
};

export function RoleFacetedFilter<TData, TValue>({
  column,
}: RoleFacetedFilterProps<TData, TValue>) {
  return (
    <DataTableFacetedFilter
      column={column}
      multiple
      options={ROLE_OPTIONS}
      title="角色"
    />
  );
}

type ActiveFacetedFilterProps<TData, TValue> = {
  column?: Column<TData, TValue>;
};

export function ActiveFacetedFilter<TData, TValue>({
  column,
}: ActiveFacetedFilterProps<TData, TValue>) {
  return (
    <DataTableFacetedFilter
      column={column}
      options={ACTIVE_OPTIONS}
      title="是否启用"
    />
  );
}
