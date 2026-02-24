"use client";

import { DataTable, useDataTableSearch } from "@repo/next-table";
import type { DeviceGiftCard, Facets } from "@repo/services/haivivi";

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
      rowCount={total}
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
