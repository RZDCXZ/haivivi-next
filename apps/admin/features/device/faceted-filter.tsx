"use client";

import { DataTableFacetedFilter } from "@repo/ui";
import type { Column } from "@tanstack/react-table";

import { stateOptions } from "./constants";

type FacetedFilterProps<TData, TValue> = {
  column?: Column<TData, TValue>;
  title?: string;
};

export function StateFacetedFilter<TData, TValue>({
  column,
  title = "状态",
}: FacetedFilterProps<TData, TValue>) {
  return (
    <DataTableFacetedFilter
      column={column}
      multiple
      options={stateOptions}
      title={title}
    />
  );
}
