"use client";

import {
  DataTableRefreshButton,
  DataTableViewOptions,
  setTableFilters,
} from "@repo/next-table";
import type { Feedback } from "@repo/services/haivivi";
import { Button, SearchInput } from "@repo/ui";
import type { Table } from "@tanstack/react-table";
import dayjs from "dayjs";
import { XIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { DateRangeTableFilter } from "@/components/data-table-filter";

type DataTableToolbarProps = {
  table: Table<Feedback>;
};

export function DataTableToolbar({ table }: DataTableToolbarProps) {
  const filters = table.getState().columnFilters;

  const currentSearch = useMemo(
    () => filters.find((f) => f.id === "search")?.value as string | undefined,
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

  useEffect(() => {
    setSearchValue(currentSearch ?? "");
  }, [currentSearch]);

  // 处理搜索
  const handleSearch = (value: string) => {
    setTableFilters(table, { search: value });
  };

  const handleCreatedAtChange = (range: [Date, Date] | undefined) => {
    if (!range) {
      setTableFilters(table, {
        createdAt: null,
      });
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
          placeholder="请输入内容或联系方式"
          value={searchValue}
        />

        <div className="flex items-center gap-2">
          <DateRangeTableFilter
            onChange={handleCreatedAtChange}
            title="创建时间"
            value={createdAt}
          />

          {(createdAt || currentSearch) && (
            <Button
              className="hidden h-8 px-2 lg:flex xl:px-3"
              onClick={() => {
                setTableFilters(table, {
                  createdAt: null,
                  search: "",
                });
                setSearchValue("");
              }}
              variant="ghost"
            >
              重置
              <XIcon className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      <div className="-space-x-1 flex items-center">
        <DataTableRefreshButton table={table} />
        <DataTableViewOptions table={table} />
      </div>
    </div>
  );
}
