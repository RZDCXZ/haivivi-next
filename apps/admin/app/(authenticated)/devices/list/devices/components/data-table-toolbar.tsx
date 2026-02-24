"use client";

import { ymd } from "@repo/lib/lang";
import type { Device } from "@repo/services/haivivi";
import {
  DataTableExportButton,
  DataTableExporter,
  DataTableMoreButton,
  DataTableRefreshButton,
  DataTableResetButton,
  DataTableViewOptions,
  SearchInput,
  useDataTableExport,
  useMediaQuery,
  useTableFilters,
} from "@repo/ui";
import { useUpdateEffect } from "@repo/ui/hooks/use-update-effect";
import type { Table } from "@tanstack/react-table";
import { useState } from "react";

import { CityCascadedFacetedFilter } from "@/features/city";
import { DeviceStateFacetedFilter } from "@/features/device";
import { sitemap } from "@/sitemap";
import { searchSchema } from "../schema";
import { MoreFilterSheet } from "./sheet";

const fieldMap: Record<string, string> = {
  sku: "SKU",
  sn: "SN",
  salesOrderNo: "设备订单号",
  imei: "IMEI",
  state: "状态",
  activateCity: "激活城市",
  activeAt: "激活时间",
  mfr: "制造商",
  seller: "销售渠道",
  stockState: "库存状态",
  saleState: "销售状态",
};

type DataTableToolbarProps = {
  table: Table<Device>;
};

export function DataTableToolbar({ table }: DataTableToolbarProps) {
  const { filters, setFilters } = useTableFilters(table, searchSchema);
  const [searchValue, setSearchValue] = useState(filters.q ?? "");
  const exporter = useDataTableExport({
    table,
    apiEndpoint: `${sitemap.devices.listDevices()}/export`,
  });
  const { xxl } = useMediaQuery();

  const excludedColumns = xxl ? ["q", "activateCity", "state"] : ["q"];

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
          placeholder="请输入SN或订单号"
          value={searchValue}
        />
        <div className="hidden 2xl:flex">
          <DeviceStateFacetedFilter column={table.getColumn("state")} />
        </div>
        <div className="hidden 2xl:flex">
          <CityCascadedFacetedFilter column={table.getColumn("activateCity")} />
        </div>

        <MoreFilterSheet table={table}>
          <DataTableMoreButton
            excludes={excludedColumns}
            fieldMap={fieldMap}
            table={table}
          />
        </MoreFilterSheet>

        <DataTableResetButton table={table} />
      </div>

      <div className="-space-x-1 flex items-center">
        <DataTableRefreshButton table={table} />
        <DataTableViewOptions table={table} />
        <DataTableExportButton onClick={() => exporter.onOpenChange(true)} />
        <DataTableExporter
          {...exporter}
          filename={`设备列表${ymd(new Date())}`}
        />
      </div>
    </div>
  );
}
