"use client";

import { DataTableFacetedFilter } from "@repo/next-table";
import type { Column } from "@tanstack/react-table";
import { Loader2Icon } from "lucide-react";
import React from "react";

import { useAllCharacters } from "./hook";

type CharacterFacetedFilterProps<TData, TValue> = {
  column?: Column<TData, TValue>;
  title?: string;
};

export function CharacterFacetedFilter<TData, TValue>({
  column,
  title = "角色",
}: CharacterFacetedFilterProps<TData, TValue>) {
  const { data, isLoading } = useAllCharacters();

  const options = React.useMemo(() => {
    if (!data) {
      return [];
    }
    return data.map((c) => ({ label: c.name, value: c.id }));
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
