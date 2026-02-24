"use client";

import type { DeviceGiftCard, Facets } from "@repo/services/haivivi";
import { DataTable, useDataTableSearch } from "@repo/ui/components/data-table";

import { searchSchema } from "../schema";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

type DeviceGiftCardsDataTableProps = {
  deviceGiftCards: DeviceGiftCard[];
  total: number;
  facets: Facets;
};

export function DeviceGiftCardsDataTable({
  deviceGiftCards,
  total,
  facets,
}: DeviceGiftCardsDataTableProps) {
  const tableSearch = useDataTableSearch({
    schema: searchSchema,
    facets,
  });

  return (
    <DataTable
      columns={columns}
      data={deviceGiftCards}
      defaultColumnVisibility={{
        code: true,
        campaignId: true,
        mfrWeek: true,
        expireAt: true,
        remark: true,
        seller: true,
        mfr: true,
        user: true,
        sn: true,
        useAt: true,
        createdAt: true,
      }}
      rowCount={total}
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
