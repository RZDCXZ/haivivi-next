"use client";

import { SearchInput } from "@repo/ui/components/input";
import { useUpdateEffect } from "@repo/ui/hooks/use-update-effect";
import type { Table } from "@tanstack/react-table";
import type { ReactNode } from "react";
import { useState } from "react";
import type { z } from "zod";

import { DataTableAddButton } from "./data-table-add-button";
import { DataTableRefreshButton } from "./data-table-refresh-button";
import { DataTableResetButton } from "./data-table-reset-button";
import { DataTableViewOptions } from "./data-table-view-options";
import { useTableFilters } from "./use-table-filters";

export type DataTableToolbarProps<TData = unknown> = {
  table: Table<TData>;
  /** 与表格筛选一致的搜索 schema（用于 useTableFilters 类型推断） */
  searchSchema: z.ZodType;
  /** 搜索框占位文案 */
  searchPlaceholder?: string;
  /** 大屏内联展示的筛选器（如 FacetedFilter），2xl 以下收起到「更多筛选」 */
  inlineFilters?: ReactNode;
  /** 「更多筛选」区域：通常为 MoreFilterSheet + DataTableMoreButton，小屏显示 */
  moreFilterSlot?: ReactNode;
  /** 重置时额外清理的字段（如清空搜索框用） */
  onReset?: () => void;
  /** 重置按钮要排除的列，不展示在 badge 中 */
  resetExcludes?: string[];
  /** 右侧操作区插槽（如 Switch、导出按钮等），在「新增 / 刷新 / 列设置」前 */
  rightSlot?: ReactNode;
};

/**
 * 通用表格工具栏：复用布局与样式，搜索 + 内联筛选 + 更多筛选抽屉 + 重置 + 右侧操作。
 * 筛选器与更多抽屉内容由调用方通过 inlineFilters / moreFilterSlot 传入。
 */
export function DataTableToolbar<TData = unknown>({
  table,
  searchSchema,
  searchPlaceholder = "请输入名称",
  inlineFilters,
  moreFilterSlot,
  onReset,
  resetExcludes,
  rightSlot,
}: DataTableToolbarProps<TData>) {
  const { filters, setFilters } = useTableFilters(table, searchSchema);
  const [searchValue, setSearchValue] = useState(
    (filters as { q?: string }).q ?? ""
  );

  useUpdateEffect(() => {
    setSearchValue((filters as { q?: string }).q ?? "");
  }, [(filters as { q?: string }).q]);

  const handleSearch = (value: string) => {
    setFilters({ q: value || undefined } as Partial<Record<string, unknown>>);
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <SearchInput
          className="h-8 w-[220px] xl:w-[270px]"
          onSearch={handleSearch}
          onValueChange={setSearchValue}
          placeholder={searchPlaceholder}
          value={searchValue}
        />

        {inlineFilters && (
          <div className={moreFilterSlot ? "hidden 2xl:flex" : "flex"}>
            {inlineFilters}
          </div>
        )}

        {moreFilterSlot && <div className="2xl:hidden">{moreFilterSlot}</div>}

        <DataTableResetButton
          excludes={resetExcludes}
          onReset={onReset}
          table={table}
        />
      </div>

      <div className="-space-x-1 flex items-center">
        {rightSlot}
        <DataTableAddButton />
        <DataTableRefreshButton table={table} />
        <DataTableViewOptions table={table} />
      </div>
    </div>
  );
}
