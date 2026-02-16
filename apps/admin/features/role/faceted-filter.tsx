"use client";

import { DataTableFacetedFilter } from "@repo/ui";
import type { Column } from "@tanstack/react-table";
import { Loader2Icon } from "lucide-react";
import React from "react";

import { useAllRoles } from "./hook";

type RoleFacetedFilterProps<TData, TValue> = {
  column?: Column<TData, TValue>;
  title?: string;
};

export function RoleFacetedFilter<TData, TValue>({
  column,
  title = "角色",
}: RoleFacetedFilterProps<TData, TValue>) {
  const { data, isLoading } = useAllRoles();

  const options = React.useMemo(() => {
    if (!data) {
      return [];
    }
    return data.map((r) => ({ label: r.name, value: r.id }));
  }, [data]);

  if (isLoading) {
    return (
      <div className="inline-flex h-8 items-center justify-center rounded-md border border-dashed bg-background px-2.5">
        <div className="flex items-center lg:gap-2">
          <Loader2Icon className="size-4 animate-spin" />
          <div className="hidden font-medium text-sm lg:flex">{title}</div>
        </div>
      </div>
    );
  }

  return (
    <DataTableFacetedFilter
      column={column}
      loading={isLoading}
      multiple
      options={options}
      title={title}
    />
  );
}
