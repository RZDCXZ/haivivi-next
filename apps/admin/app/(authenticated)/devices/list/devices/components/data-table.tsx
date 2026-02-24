"use client";

import type { Device, Facets } from "@repo/services/haivivi";
import { DataTable, useDataTableSearch } from "@repo/ui";

import { searchSchema } from "../schema";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

const defaultColumnVisibility = {
  mfr: false,
  seller: false,
  mfrWeek: false,
  guaranteeDays: false,
  saleState: false,
  stockState: false,
  activateIp: false,
  activateCity: false,
  lastSeenAt: false,
  destroyAt: false,
  abnormalState: false,
  imei: false,
};

type DevicesDataTableProps = {
  devices: Device[];
  total: number;
  facets: Facets;
};

export function DevicesDataTable({
  devices,
  total,
  facets,
}: DevicesDataTableProps) {
  const tableSearch = useDataTableSearch({
    schema: searchSchema,
    facets,
  });

  return (
    <DataTable
      columns={columns}
      data={devices}
      defaultColumnVisibility={defaultColumnVisibility}
      rowCount={total}
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
