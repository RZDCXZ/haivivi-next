"use client";

import type { Device, Facets } from "@repo/services/haivivi";
import { DataTable, useDataTableSearch } from "@repo/ui/components/data-table";

import { searchSchema } from "../schema";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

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
      defaultColumnVisibility={{
        sn: true,
        sku: true,
        model: true,
        eid: true,
        mfr: false,
        seller: false,
        mfrWeek: false,
        guaranteeDays: false,
        saleState: false,
        stockState: false,
        salesOrderNo: true,
        activateIp: false,
        activateCity: false,
        activeAt: true,
        state: true,
        lastSeenAt: false,
        destroyAt: false,
        abnormalState: false,
        imei: false,
        virtualDevice: true,
      }}
      rowCount={total}
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
