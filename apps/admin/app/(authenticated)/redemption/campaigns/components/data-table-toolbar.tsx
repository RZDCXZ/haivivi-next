"use client";

import { ymd } from "@repo/lib/lang";
import type { Campaign } from "@repo/services/haivivi";
import {
  DataTableAddButton,
  DataTableExportButton,
  DataTableExporter,
  DataTableMoreButton,
  DataTableRefreshButton,
  DataTableResetButton,
  DataTableViewOptions,
  SearchInput,
  useDataTableExport,
  useTableFilters,
} from "@repo/ui";
import { useUpdateEffect } from "@repo/ui/hooks/use-update-effect";
import type { Table } from "@tanstack/react-table";
import { useState } from "react";

import { GtmTagFacetedFilter, TypeFacetedFilter } from "@/features/campaign";
import { CAMPAIGNS_PATH } from "../constants";
import { searchSchema } from "../schema";
import { MoreFilterSheet } from "./sheet";

const fieldMap: Record<string, string> = {
  type: "类型",
  gtmTag: "GTM",
};

const excludedColumns = ["q"];

type DataTableToolbarProps = {
  table: Table<Campaign>;
};

export function DataTableToolbar({ table }: DataTableToolbarProps) {
  const { filters, setFilters } = useTableFilters(table, searchSchema);
  const [searchValue, setSearchValue] = useState(filters.q ?? "");

  const exporter = useDataTableExport({
    table,
    apiEndpoint: `${CAMPAIGNS_PATH}/export`,
  });

  useUpdateEffect(() => {
    setSearchValue(filters.q ?? "");
  }, [filters.q]);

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

        <div className="hidden 2xl:flex">
          <TypeFacetedFilter column={table.getColumn("type")} />
        </div>

        <div className="hidden 2xl:flex">
          <GtmTagFacetedFilter column={table.getColumn("gtmTag")} />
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
        <DataTableAddButton />
        <DataTableRefreshButton table={table} />
        <DataTableViewOptions table={table} />
        <DataTableExportButton onClick={() => exporter.onOpenChange(true)} />
        <DataTableExporter {...exporter} filename={`促销${ymd(new Date())}`} />
      </div>
    </div>
  );
}
