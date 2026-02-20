"use client";

import {
  Button,
  DataTableFacetedFilter,
  DataTableMoreButton,
  DataTableRefreshButton,
  DataTableResetButton,
  DataTableUploadButton,
  DataTableViewOptions,
  SearchInput,
  useTableFilters,
} from "@repo/ui";
import { useUpdateEffect } from "@repo/ui/hooks/use-update-effect";
import type { Table } from "@tanstack/react-table";
import { useMemo, useState } from "react";

import { PublishedFacetedFilter } from "@/features/common";
import { searchSchema } from "../schema";
import type { AudioTrackRow } from "./data-table-columns";
import { MoreFilterSheet } from "./sheet";

const fieldMap: Record<string, string> = {
  tags: "标签",
  isPublished: "是否上架",
};
const excludedColumns = ["q"];

type DataTableToolbarProps = {
  table: Table<AudioTrackRow>;
};

export function DataTableToolbar({ table }: DataTableToolbarProps) {
  const { filters, setFilters } = useTableFilters(table, searchSchema);
  const [searchValue, setSearchValue] = useState(filters.q ?? "");

  useUpdateEffect(() => {
    setSearchValue(filters.q ?? "");
  }, [filters.q]);

  const handleSearch = (value: string) => {
    setFilters({ q: value || undefined });
  };

  // 标签选项 — 从列 facets 获取
  const tagFacets = table.getColumn("tags")?.getFacetedUniqueValues();
  const tagOptions = useMemo(
    () =>
      tagFacets
        ? [...tagFacets.keys()].map((tag) => ({
            label: String(tag),
            value: tag,
          }))
        : [],
    [tagFacets]
  );

  const selectedCount = table.getFilteredSelectedRowModel().rows.length;

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <SearchInput
          className="h-8 w-55 xl:w-67.5"
          onSearch={handleSearch}
          onValueChange={setSearchValue}
          placeholder="请输入曲名或作者"
          value={searchValue}
        />
        <div className="hidden 2xl:flex">
          <DataTableFacetedFilter
            column={table.getColumn("tags")}
            multiple
            options={tagOptions}
            title="标签"
          />
        </div>
        <div className="hidden 2xl:flex">
          <PublishedFacetedFilter column={table.getColumn("isPublished")} />
        </div>
        <MoreFilterSheet table={table}>
          <DataTableMoreButton
            excludes={excludedColumns}
            fieldMap={fieldMap}
            table={table}
          />
        </MoreFilterSheet>
        <DataTableResetButton table={table} />
      </div>

      <div className="-space-x-1 flex items-center">
        <Button className="mr-1 h-8" disabled={selectedCount === 0} size="sm">
          加入专辑
        </Button>
        <DataTableUploadButton />
        <DataTableRefreshButton table={table} />
        <DataTableViewOptions table={table} />
      </div>
    </div>
  );
}
