"use client";

import { DataTableFacetedFilter } from "@repo/ui";
import type { Column } from "@tanstack/react-table";

import { PUBLISHED_OPTIONS } from "./constants";

type PublishedFacetedFilterProps<TData, TValue> = {
  column?: Column<TData, TValue>;
};

export function PublishedFacetedFilter<TData, TValue>({
  column,
}: PublishedFacetedFilterProps<TData, TValue>) {
  return (
    <DataTableFacetedFilter
      column={column}
      options={PUBLISHED_OPTIONS}
      title="是否上架"
    />
  );
}
