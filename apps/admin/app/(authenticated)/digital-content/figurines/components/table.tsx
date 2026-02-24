"use client";

import type { Facets, Figurine } from "@repo/services/haivivi";
import { DataTable, useDataTableSearch } from "@repo/ui";

import { searchSchema } from "../schema";
import { columns } from "./columns";
import { Toolbar } from "./toolbar";

type DataTableProps = {
  data: Figurine[];
  total: number;
  facets: Facets;
};

export function FigurineDataTable({ data, total, facets }: DataTableProps) {
  const tableSearch = useDataTableSearch({
    schema: searchSchema,
    facets,
  });

  return (
    <DataTable
      columns={columns}
      data={data}
      rowCount={total}
      toolbarComponent={Toolbar}
      {...tableSearch}
    />
  );
}
