"use client";

import { DataTableFacetedFilter } from "@repo/next-table";
import type { Column } from "@tanstack/react-table";

import { statusColorClassNames, statusOptions } from "./constants";

function createDotIcon(colorClass: string) {
  function DotIcon() {
    return <span className={`size-1.5 shrink-0 rounded-full ${colorClass}`} />;
  }
  return DotIcon;
}

const optionsWithIcons = statusOptions.map((opt) => ({
  ...opt,
  icon: createDotIcon(statusColorClassNames[opt.value]),
}));

type NotiStatusFacetedFilterProps<TData, TValue> = {
  column?: Column<TData, TValue>;
};

export function NotiStatusFacetedFilter<TData, TValue>({
  column,
}: NotiStatusFacetedFilterProps<TData, TValue>) {
  return (
    <DataTableFacetedFilter
      column={column}
      options={optionsWithIcons}
      title="状态"
    />
  );
}
