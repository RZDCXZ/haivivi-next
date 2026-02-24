"use client";

import type { CharacterListItem } from "@repo/services/haivivi";
import {
  DataTableAddButton,
  DataTableMoreButton,
  DataTableRefreshButton,
  DataTableResetButton,
  DataTableViewOptions,
  SearchInput,
  Switch,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  useTableFilters,
} from "@repo/ui";
import { useMediaQuery } from "@repo/ui/hooks/use-media-query";
import { useUpdateEffect } from "@repo/ui/hooks/use-update-effect";
import type { Table } from "@tanstack/react-table";
import { useState } from "react";

import { CharacterTypeFacetedFilter } from "@/features/character";
import { PublishedFacetedFilter } from "@/features/common";
import { searchSchema } from "../schema";
import { MoreFilterSheet } from "./sheet";

const fieldMap: Record<string, string> = {
  type: "类型",
  isPublished: "是否上架",
  chatTopicIds: "聊天主题",
  albumIds: "专辑",
  podcastIds: "播客",
};

type DataTableToolbarProps = {
  table: Table<CharacterListItem>;
};

export function DataTableToolbar({ table }: DataTableToolbarProps) {
  const { filters, setFilters } = useTableFilters(table, searchSchema);
  const [searchValue, setSearchValue] = useState(filters.q ?? "");
  const { xxl } = useMediaQuery();

  // 大屏幕上 type/isPublished 已作为独立 FacetedFilter 显示，排除避免重复
  const excludedColumns = xxl
    ? ["q", "isBuiltin", "type", "isPublished"]
    : ["q", "isBuiltin"];

  useUpdateEffect(() => {
    setSearchValue(filters.q ?? "");
  }, [filters.q]);

  const handleSearch = (value: string) => {
    setFilters({ q: value || undefined });
  };

  const handleBuiltinToggle = (checked: boolean) => {
    setFilters({ isBuiltin: checked ? true : undefined });
  };

  const handleReset = () => {
    setFilters({
      q: undefined,
      type: undefined,
      isPublished: undefined,
      chatTopicIds: undefined,
      albumIds: undefined,
      podcastIds: undefined,
    });
    setSearchValue("");
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <SearchInput
          className="h-8 w-[220px] xl:w-[270px]"
          onSearch={handleSearch}
          onValueChange={setSearchValue}
          placeholder="请输入名称或标签"
          value={searchValue}
        />

        <div className="hidden 2xl:flex">
          <CharacterTypeFacetedFilter column={table.getColumn("type")} />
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

        <DataTableResetButton
          excludes={["isBuiltin"]}
          onReset={handleReset}
          table={table}
        />
      </div>

      <div className="-space-x-1 flex items-center">
        <Tooltip delayDuration={1500}>
          <TooltipTrigger asChild>
            <div className="flex items-center px-2">
              <Switch
                checked={filters.isBuiltin === true}
                onCheckedChange={handleBuiltinToggle}
              />
            </div>
          </TooltipTrigger>
          <TooltipContent>仅展示内置角色</TooltipContent>
        </Tooltip>

        <DataTableAddButton />
        <DataTableRefreshButton table={table} />
        <DataTableViewOptions table={table} />
      </div>
    </div>
  );
}
