"use client";

import type { Campaign, Facets } from "@repo/services/haivivi";
import { DataTable, useDataTableSearch } from "@repo/ui/components/data-table";

import { searchSchema } from "../schema";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

type CampaignsDataTableProps = {
  campaigns: Campaign[];
  total: number;
  facets: Facets;
};

export function CampaignsDataTable({
  campaigns,
  total,
  facets,
}: CampaignsDataTableProps) {
  const tableSearch = useDataTableSearch({
    schema: searchSchema,
    facets,
  });

  return (
    <DataTable
      columns={columns}
      data={campaigns}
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
