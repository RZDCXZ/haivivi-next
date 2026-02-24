"use client";

import { DataTableFacetedFilter } from "@repo/next-table";
import type { Column } from "@tanstack/react-table";

import { stateColorClassNames, stateOptions } from "./constants";

function createDotIcon(colorClass: string) {
  function DotIcon() {
    return <span className={`size-1.5 shrink-0 rounded-full ${colorClass}`} />;
  }
  return DotIcon;
}

const optionsWithIcons = stateOptions.map((opt) => ({
  ...opt,
  icon: createDotIcon(stateColorClassNames[opt.value]),
}));

type DeviceFacetedFilterProps<TData, TValue> = {
  column?: Column<TData, TValue>;
  title?: string;
};

export function DeviceStateFacetedFilter<TData, TValue>({
  column,
  title = "状态",
}: DeviceFacetedFilterProps<TData, TValue>) {
  return (
    <DataTableFacetedFilter
      column={column}
      multiple
      options={optionsWithIcons}
      title={title}
    />
  );
}
