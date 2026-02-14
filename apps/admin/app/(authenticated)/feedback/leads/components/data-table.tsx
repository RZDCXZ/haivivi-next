"use client";

import type { Lead } from "@repo/services/haivivi";
import { DataTable, useDataTableSearch } from "@repo/ui/components/data-table";

import { searchSchema } from "../schema";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

type LeadsDataTableProps = {
  data: Lead[];
  total: number;
};

export function LeadsDataTable({ data, total }: LeadsDataTableProps) {
  const tableSearch = useDataTableSearch({
    schema: searchSchema,
  });

  return (
    <DataTable
      columns={columns}
      data={data}
      defaultColumnVisibility={{
        email: true,
        createdAt: true,
      }}
      rowCount={total}
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
