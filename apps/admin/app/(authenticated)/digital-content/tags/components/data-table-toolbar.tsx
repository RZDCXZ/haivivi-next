"use client";

import {
  DataTableAddButton,
  DataTableRefreshButton,
  DataTableViewOptions,
  useTableFilters,
} from "@repo/next-table";
import type { Tag } from "@repo/services/haivivi";
import { SearchInput } from "@repo/ui";
import type { Table } from "@tanstack/react-table";
import { useEffect, useState } from "react";

import { searchSchema } from "../schema";
import { TagEditor } from "./editor";

type DataTableToolbarProps = {
  table: Table<Tag>;
};

export function DataTableToolbar({ table }: DataTableToolbarProps) {
  const { filters, setFilters } = useTableFilters(table, searchSchema);
  // 本地搜索输入状态
  const [searchValue, setSearchValue] = useState(filters.q ?? "");

  // 同步过滤器到搜索框
  useEffect(() => {
    setSearchValue(filters.q ?? "");
  }, [filters.q]);

  // 处理搜索 — 通过表格的列过滤器机制，自动触发加载遮罩
  const handleSearch = (value: string) => {
    setFilters({ q: value });
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <SearchInput
          className="h-8 w-[220px] xl:w-[270px]"
          onSearch={handleSearch}
          onValueChange={setSearchValue}
          placeholder="请输入名称"
          value={searchValue}
        />
      </div>

      <div className="-space-x-1 flex items-center">
        {/* 新增按钮 */}
        <TagEditor>
          <DataTableAddButton />
        </TagEditor>

        {/* 刷新按钮 */}
        <DataTableRefreshButton table={table} />

        {/* 列可见性控制 */}
        <DataTableViewOptions table={table} />
      </div>
    </div>
  );
}
