"use client";

import { ymd } from "@repo/lib/lang";
import type { Lead } from "@repo/services/haivivi";
import {
  Button,
  DataTableExporter,
  DataTableRefreshButton,
  DataTableResetButton,
  DataTableViewOptions,
  SearchInput,
  setTableFilters,
  useDataTableExport,
} from "@repo/ui";
import { useUpdateEffect } from "@repo/ui/hooks/use-update-effect";
import type { Table } from "@tanstack/react-table";
import dayjs from "dayjs";
import { FileOutputIcon } from "lucide-react";
import { useMemo, useState } from "react";

import { DateRangeTableFilter } from "@/components/data-table-filter";
import { LEADS_PATH } from "../constants";

type DataTableToolbarProps = {
  table: Table<Lead>;
};

export function DataTableToolbar({ table }: DataTableToolbarProps) {
  const filters = table.getState().columnFilters;

  const currentSearch = useMemo(
    () => filters.find((f) => f.id === "q")?.value as string | undefined,
    [filters]
  );
  const currentCreatedAt = useMemo(
    () =>
      filters.find((f) => f.id === "createdAt")?.value as
        | [string, string]
        | undefined,
    [filters]
  );

  const [searchValue, setSearchValue] = useState(currentSearch ?? "");

  const createdAt = useMemo(() => {
    if (!(currentCreatedAt?.[0] && currentCreatedAt?.[1])) {
      return;
    }
    const start = new Date(currentCreatedAt[0]);
    const end = new Date(currentCreatedAt[1]);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      return;
    }
    return [start, end] as [Date, Date];
  }, [currentCreatedAt]);

  // 导出功能
  const exporter = useDataTableExport({
    table,
    apiEndpoint: `${LEADS_PATH}/export`,
  });

  // 同步过滤器到搜索框（跳过首次渲染）
  useUpdateEffect(() => {
    setSearchValue(currentSearch ?? "");
  }, [currentSearch]);

  // 处理搜索
  const handleSearch = (value: string) => {
    setTableFilters(table, { q: value || undefined });
  };

  const handleCreatedAtChange = (range: [Date, Date] | undefined) => {
    if (!range) {
      setTableFilters(table, { createdAt: null });
      return;
    }
    const [start, end] = range;
    setTableFilters(table, {
      createdAt: [
        dayjs(start).startOf("day").toISOString(),
        dayjs(end).endOf("day").toISOString(),
      ],
    });
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <SearchInput
          className="h-8 w-[220px] xl:w-[270px]"
          onSearch={handleSearch}
          onValueChange={setSearchValue}
          placeholder="请输入邮箱名"
          value={searchValue}
        />

        {/* 日期范围筛选 */}
        <DateRangeTableFilter
          onChange={handleCreatedAtChange}
          title="订阅时间"
          value={createdAt}
        />

        {/* 重置 */}
        <DataTableResetButton table={table} />
      </div>

      <div className="-space-x-1 flex items-center">
        {/* 刷新按钮 */}
        <DataTableRefreshButton table={table} />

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
        <DataTableExporter
          {...exporter}
          filename={`订阅邮箱${ymd(new Date())}`}
        />
      </div>
    </div>
  );
}
