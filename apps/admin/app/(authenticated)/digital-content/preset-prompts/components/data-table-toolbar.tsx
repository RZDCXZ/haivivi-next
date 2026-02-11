"use client";

import type { PresetPrompt } from "@repo/services/haivivi";
import {
  Button,
  DataTableRefresh,
  DataTableViewOptions,
  getTableFilter,
  SearchInput,
  setTableFilters,
} from "@repo/ui";
import type { Table } from "@tanstack/react-table";
import { PlusIcon } from "lucide-react";
import { useEffect, useState } from "react";

type DataTableToolbarProps = {
  table: Table<PresetPrompt>;
};

export function DataTableToolbar({ table }: DataTableToolbarProps) {
  // 从表格列过滤器获取当前搜索值
  const currentSearch = getTableFilter<string>(table, "search");
  const [searchValue, setSearchValue] = useState(currentSearch);

  // 同步过滤器到搜索框
  useEffect(() => {
    setSearchValue(currentSearch);
  }, [currentSearch]);

  // 处理搜索 — 通过表格的列过滤器机制，自动触发加载遮罩
  const handleSearch = (value: string) => {
    setTableFilters(table, { search: value });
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
        <Button className="h-8 w-8" size="icon" title="新增" variant="ghost">
          <PlusIcon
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
