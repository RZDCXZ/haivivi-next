"use client";

import { DataTableFacetedFilter } from "@repo/ui";
import type { Column } from "@tanstack/react-table";

export const PUBLISHED_OPTIONS = [
  { label: "已上架", value: true },
  { label: "未上架", value: false },
];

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
