"use client";

import type { PresetPrompt } from "@repo/services/haivivi";
import {
  DataTableAddButton,
  DataTableRefreshButton,
  DataTableViewOptions,
  SearchInput,
  useTableFilters,
} from "@repo/ui";
import { useUpdateEffect } from "@repo/ui/hooks/use-update-effect";
import type { Table } from "@tanstack/react-table";
import { useState } from "react";

import { searchSchema } from "../schema";
import { PromptEditor } from "./editor";

type DataTableToolbarProps = {
  table: Table<PresetPrompt>;
};

export function DataTableToolbar({ table }: DataTableToolbarProps) {
  const { filters, setFilters } = useTableFilters(table, searchSchema);
  // 本地搜索输入状态
  const [searchValue, setSearchValue] = useState(filters.q);

  // 同步过滤器到搜索框（跳过首次渲染，避免多渲染一次）
  useUpdateEffect(() => {
    setSearchValue(filters.q);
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
          placeholder="请输入标题"
          value={searchValue}
        />
      </div>

      <div className="-space-x-1 flex items-center">
        {/* 新增按钮 */}
        <PromptEditor>
          <DataTableAddButton />
        </PromptEditor>

        {/* 刷新按钮 */}
        <DataTableRefreshButton table={table} />

        {/* 列可见性控制 */}
        <DataTableViewOptions table={table} />
      </div>
    </div>
  );
}
