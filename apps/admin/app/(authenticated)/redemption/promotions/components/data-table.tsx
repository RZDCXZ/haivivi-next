"use client";

import type { Facets, Promotion } from "@repo/services/haivivi";
import { DataTable, useDataTableSearch } from "@repo/ui/components/data-table";

import { searchSchema } from "../schema";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

type PromotionsDataTableProps = {
  promotions: Promotion[];
  total: number;
  facets: Facets;
};

export function PromotionsDataTable({
  promotions,
  total,
  facets,
}: PromotionsDataTableProps) {
  const tableSearch = useDataTableSearch({
    schema: searchSchema,
    facets,
  });

  return (
    <DataTable
      columns={columns}
      data={promotions}
      defaultColumnVisibility={{
        name: true,
        type: true,
        resource: true,
        quantity: true,
        gtmTag: true,
      }}
      rowCount={total}
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
