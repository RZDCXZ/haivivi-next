"use client";

import type { Notification } from "@repo/services/haivivi";
import {
  DataTableMoreButton,
  DataTableRefreshButton,
  DataTableResetButton,
  DataTableViewOptions,
  SearchInput,
  useTableFilters,
} from "@repo/ui";
import { useUpdateEffect } from "@repo/ui/hooks/use-update-effect";
import type { Table } from "@tanstack/react-table";
import dayjs from "dayjs";
import { useState } from "react";

import { DateRangeTableFilter } from "@/components/data-table-filter";
import { NotiStatusFacetedFilter } from "@/features/notification";
import { searchSchema } from "../schema";
import { MoreFilterSheet } from "./sheet";

const fieldMap: Record<string, string> = {
  status: "状态",
  sentAt: "发送时间",
};

const excludedColumns = ["q"];

type DataTableToolbarProps = {
  table: Table<Notification>;
};

export function DataTableToolbar({ table }: DataTableToolbarProps) {
  const { filters, setFilters } = useTableFilters(table, searchSchema);
  const [searchValue, setSearchValue] = useState(filters.q ?? "");

  useUpdateEffect(() => {
    setSearchValue(filters.q ?? "");
  }, [filters.q]);

  const handleSearch = (value: string) => {
    setFilters({ q: value || "" });
  };

  const handleSentAtChange = (range: [Date, Date] | undefined) => {
    if (!range) {
      setFilters({ sentAt: undefined });
      return;
    }
    const [start, end] = range;
    setFilters({
      sentAt: [
        dayjs(start).startOf("day").toISOString(),
        dayjs(end).endOf("day").toISOString(),
      ] as unknown as [Date, Date],
    });
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <SearchInput
          className="h-8 w-55 xl:w-67.5"
          onSearch={handleSearch}
          onValueChange={setSearchValue}
          placeholder="请输入标题或标签"
          value={searchValue}
        />

        <div className="hidden 2xl:flex">
          <NotiStatusFacetedFilter column={table.getColumn("status")} />
        </div>

        <div className="hidden 2xl:flex">
          <DateRangeTableFilter
            onChange={handleSentAtChange}
            title="发送时间"
            value={filters.sentAt}
          />
        </div>

        <div className="2xl:hidden">
          <MoreFilterSheet table={table}>
            <DataTableMoreButton
              excludes={excludedColumns}
              fieldMap={fieldMap}
              table={table}
            />
          </MoreFilterSheet>
        </div>

        <DataTableResetButton table={table} />
      </div>

      <div className="-space-x-1 flex items-center">
        <DataTableRefreshButton table={table} />
        <DataTableViewOptions table={table} />
      </div>
    </div>
  );
}
