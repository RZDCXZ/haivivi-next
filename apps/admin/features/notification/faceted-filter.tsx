"use client";

import { DataTableFacetedFilter } from "@repo/ui";
import type { Column } from "@tanstack/react-table";

import { statusOptions } from "./constants";

type StatusFacetedFilterProps<TData, TValue> = {
  column?: Column<TData, TValue>;
};

export function StatusFacetedFilter<TData, TValue>({
  column,
}: StatusFacetedFilterProps<TData, TValue>) {
  return (
    <DataTableFacetedFilter
      column={column}
      options={statusOptions}
      title="状态"
    />
  );
}
