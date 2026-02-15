"use client";

import { DataTableFacetedFilter } from "@repo/ui";
import type { Column } from "@tanstack/react-table";

import { gtmTagOptions, typeOptions } from "./constants";

type FacetedFilterProps<TData, TValue> = {
  column?: Column<TData, TValue>;
  title?: string;
};

export function TypeFacetedFilter<TData, TValue>({
  column,
  title = "类型",
}: FacetedFilterProps<TData, TValue>) {
  return (
    <DataTableFacetedFilter
      column={column}
      multiple
      options={typeOptions}
      title={title}
    />
  );
}

export function GtmTagFacetedFilter<TData, TValue>({
  column,
  title = "GTM",
}: FacetedFilterProps<TData, TValue>) {
  return (
    <DataTableFacetedFilter
      column={column}
      multiple
      options={gtmTagOptions}
      title={title}
    />
  );
}
