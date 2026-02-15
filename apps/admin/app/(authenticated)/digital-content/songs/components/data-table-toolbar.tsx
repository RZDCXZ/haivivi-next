"use client";

import { SHELF_STATUS_OPTIONS } from "@repo/services/haivivi/common";
import {
  Button,
  DataTableFacetedFilter,
  DataTableMoreButton,
  DataTableRefresh,
  DataTableResetButton,
  DataTableViewOptions,
  SearchInput,
  useTableFilters,
} from "@repo/ui";
import { useUpdateEffect } from "@repo/ui/hooks/use-update-effect";
import type { Table } from "@tanstack/react-table";
import { UploadIcon } from "lucide-react";
import { useMemo, useState } from "react";

import { searchSchema } from "../schema";
import type { SongRow } from "./data-table-columns";
import { MoreFilterSheet } from "./sheet";

const fieldMap: Record<string, string> = { tags: "标签", status: "是否上架" };
const excludedColumns = ["q"];

type DataTableToolbarProps = {
  table: Table<SongRow>;
  allTags: string[];
};

export function DataTableToolbar({ table, allTags }: DataTableToolbarProps) {
  const { filters, setFilters } = useTableFilters(table, searchSchema);
  // 本地搜索输入状态
  const [searchValue, setSearchValue] = useState(filters.q ?? "");

  // 同步过滤器到搜索框（跳过首次渲染，避免多渲染一次）
  useUpdateEffect(() => {
    setSearchValue(filters.q ?? "");
  }, [filters.q]);

  // 处理搜索 — 通过表格的列过滤器机制，自动触发加载遮罩
  const handleSearch = (value: string) => {
    setFilters({ q: value || undefined });
  };

  // 标签选项 — 来自服务端全量数据，不受当前页数据限制
  const tagOptions = useMemo(
    () => allTags.map((tag) => ({ label: tag, value: tag })),
    [allTags]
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
        {/* 标签筛选 — 仅大屏显示 */}
        <div className="hidden 2xl:flex">
          <DataTableFacetedFilter
            column={table.getColumn("tags")}
            multiple
            options={tagOptions}
            title="标签"
          />
        </div>

        {/* 是否上架筛选 — 仅大屏显示 */}
        <div className="hidden 2xl:flex">
          <DataTableFacetedFilter
            column={table.getColumn("status")}
            options={SHELF_STATUS_OPTIONS}
            title="是否上架"
          />
        </div>

        {/* 更多筛选 — 小屏显示 */}
        <MoreFilterSheet allTags={allTags} table={table}>
          <DataTableMoreButton
            excludes={excludedColumns}
            fieldMap={fieldMap}
            table={table}
          />
        </MoreFilterSheet>

        {/* 重置按钮 */}
        <DataTableResetButton table={table} />
      </div>

      <div className="-space-x-1 flex items-center">
        {/* 加入专辑 — 未选中时禁用 */}
        <Button className="mr-1 h-8" disabled={selectedCount === 0} size="sm">
          加入专辑
        </Button>

        {/* 上传按钮 */}
        <Button className="h-8 w-8" size="icon" title="上传" variant="ghost">
          <UploadIcon
            className="size-4 text-foreground/80 hover:text-foreground"
            strokeWidth={1.5}
          />
        </Button>

        {/* 刷新按钮 */}
        <DataTableRefresh table={table} />

        {/* 列可见性控制 */}
        <DataTableViewOptions table={table} />
      </div>
    </div>
  );
}
