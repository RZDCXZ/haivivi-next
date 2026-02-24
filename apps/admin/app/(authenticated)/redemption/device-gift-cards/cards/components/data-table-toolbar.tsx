"use client";

import { ymd } from "@repo/lib/lang";
import type { DeviceGiftCard } from "@repo/services/haivivi";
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
import dayjs from "dayjs";
import { useState } from "react";

import { DateRangeTableFilter } from "@/components/data-table-filter";
import { CampaignFacetedFilter } from "@/features/campaign";
import { sitemap } from "@/sitemap";
import { searchSchema } from "../schema";
import { MoreFilterSheet } from "./sheet";

const fieldMap: Record<string, string> = {
  campaignId: "促销",
  remark: "备注",
  sn: "兑换设备SN",
  seller: "销售渠道",
  mfr: "制造商",
  expireAt: "兑换截止日期",
  createdAt: "创建时间",
};

type DataTableToolbarProps = {
  table: Table<DeviceGiftCard>;
};

export function DataTableToolbar({ table }: DataTableToolbarProps) {
  const { filters, setFilters } = useTableFilters(table, searchSchema);
  const [searchValue, setSearchValue] = useState(filters.q ?? "");
  const exporter = useDataTableExport({
    table,
    apiEndpoint: `${sitemap.redemption.deviceGiftCards()}/cards/export`,
  });
  const { xxl } = useMediaQuery();

  const excludedColumns = xxl ? ["q", "expireAt", "campaignId"] : ["q"];

  useUpdateEffect(() => {
    setSearchValue(filters.q ?? "");
  }, [filters.q]);

  const handleSearch = (value: string) => {
    setFilters({ q: value || undefined });
  };

  const handleExpireAtChange = (value: [Date, Date] | undefined) => {
    if (!value) {
      setFilters({ expireAt: undefined });
      return;
    }

    const [start, end] = value;
    setFilters({
      expireAt: [
        dayjs(start).startOf("day").toISOString(),
        dayjs(end).endOf("day").toISOString(),
      ] as unknown as [Date, Date],
    });
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <SearchInput
          className="h-8 w-[220px] xl:w-[270px]"
          onSearch={handleSearch}
          onValueChange={setSearchValue}
          placeholder="请输入code或生产批次"
          value={searchValue}
        />
        <div className="hidden 2xl:flex">
          <DateRangeTableFilter
            column={table.getColumn("expireAt")}
            onChange={handleExpireAtChange}
            title="兑换截止日期"
            value={filters.expireAt}
          />
        </div>
        <div className="hidden 2xl:flex">
          <CampaignFacetedFilter column={table.getColumn("campaignId")} />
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
          filename={`设备礼品卡${ymd(new Date())}`}
        />
      </div>
    </div>
  );
}
