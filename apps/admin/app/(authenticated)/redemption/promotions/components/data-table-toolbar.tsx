"use client";

import { ymd } from "@repo/lib/lang";
import type { Promotion } from "@repo/services/haivivi";
import {
  Button,
  DataTableExporter,
  DataTableFacetedFilter,
  DataTableMoreButton,
  DataTableRefresh,
  DataTableResetButton,
  DataTableViewOptions,
  SearchInput,
  useDataTableExport,
  useTableFilters,
} from "@repo/ui";
import { useUpdateEffect } from "@repo/ui/hooks/use-update-effect";
import type { Table } from "@tanstack/react-table";
import { FileOutputIcon, PlusIcon } from "lucide-react";
import { useState } from "react";

import { gtmTagOptions, typeOptions } from "@/features/promotion";
import { PROMOTIONS_PATH } from "../constants";
import { searchSchema } from "../schema";
import { MoreFilterSheet } from "./sheet";

const fieldMap: Record<string, string> = {
  type: "类型",
  gtmTag: "GTM",
};

// 搜索框字段已在工具栏直接展示，不在更多按钮中重复显示
const excludedColumns = ["q"];

type DataTableToolbarProps = {
  table: Table<Promotion>;
};

export function DataTableToolbar({ table }: DataTableToolbarProps) {
  const { filters, setFilters } = useTableFilters(table, searchSchema);
  // 本地搜索输入状态
  const [searchValue, setSearchValue] = useState(filters.q ?? "");

  // 导出功能
  const exporter = useDataTableExport({
    table,
    apiEndpoint: `${PROMOTIONS_PATH}/export`,
  });

  // 同步过滤器到搜索框（跳过首次渲染）
  useUpdateEffect(() => {
    setSearchValue(filters.q ?? "");
  }, [filters.q]);

  // 处理搜索
  const handleSearch = (value: string) => {
    setFilters({ q: value || undefined });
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

        {/* 类型筛选 - 大屏显示 */}
        <div className="hidden 2xl:flex">
          <DataTableFacetedFilter
            column={table.getColumn("type")}
            multiple
            options={typeOptions}
            title="类型"
          />
        </div>

        {/* GTM 标签筛选 - 大屏显示 */}
        <div className="hidden 2xl:flex">
          <DataTableFacetedFilter
            column={table.getColumn("gtmTag")}
            multiple
            options={gtmTagOptions}
            title="GTM"
          />
        </div>

        {/* 更多筛选 - 仅小屏显示，2xl 以上内联筛选器已全部展示 */}
        <div className="2xl:hidden">
          <MoreFilterSheet table={table}>
            <DataTableMoreButton
              excludes={excludedColumns}
              fieldMap={fieldMap}
              table={table}
            />
          </MoreFilterSheet>
        </div>

        {/* 重置 */}
        <DataTableResetButton table={table} />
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

        {/* 导出按钮 */}
        <Button
          className="h-8 w-8"
          onClick={() => exporter.onOpenChange(true)}
          size="icon"
          title="导出"
          variant="ghost"
        >
          <FileOutputIcon
            className="size-4 text-foreground/80 hover:text-foreground"
            strokeWidth={1.5}
          />
        </Button>

        {/* 导出对话框 */}
        <DataTableExporter {...exporter} filename={`促销${ymd(new Date())}`} />
      </div>
    </div>
  );
}
