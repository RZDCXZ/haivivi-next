"use client";

import { DataTableFacetedFilter } from "@repo/next-table";
import type { Column } from "@tanstack/react-table";

import { gtmTagOptions, typeOptions } from "./constants";
import { useCampaignFilterOptions } from "./hook";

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

export function CampaignFacetedFilter<TData, TValue>({
  column,
  title = "促销",
}: FacetedFilterProps<TData, TValue>) {
  const { data, isLoading } = useCampaignFilterOptions();

  return (
    <DataTableFacetedFilter
      column={column}
      loading={isLoading}
      multiple
      options={data ?? []}
      searchPlaceholder="请输入促销名称"
      title={title}
    />
  );
}
