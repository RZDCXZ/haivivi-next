"use client";

import { DataTableTreeFilter } from "@repo/next-table";
import type { TreeNodeData } from "@repo/ui/components/tree";
import type { Column } from "@tanstack/react-table";

import { cityTreeData } from "./district.data";

type CityCascadedFacetedFilterProps<TData, TValue, TMultiple> = {
  column?: Column<TData, TValue>;
  title?: string;
  placeholder?: string;
  defaultExpandAll?: boolean;
  defaultExpandedKeys?: string[];
  multiple?: TMultiple;
};

export function CityCascadedFacetedFilter<
  TData,
  TValue,
  TMultiple extends boolean = true,
>({
  column,
  title = "激活城市",
  placeholder = "搜索省份或城市...",
  defaultExpandAll = false,
  defaultExpandedKeys,
  multiple = true as TMultiple,
}: CityCascadedFacetedFilterProps<TData, TValue, TMultiple>) {
  const treeData = cityTreeData as TreeNodeData<TData>[];

  return (
    <DataTableTreeFilter<TData, TValue, TMultiple>
      column={column}
      data={treeData}
      defaultExpandAll={defaultExpandAll}
      defaultExpandedKeys={defaultExpandedKeys}
      multiple={multiple}
      searchPlaceholder={placeholder}
      title={title}
    />
  );
}
