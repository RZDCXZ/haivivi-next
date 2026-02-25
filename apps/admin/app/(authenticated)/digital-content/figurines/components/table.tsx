"use client";

import { DataTable, useDataTableSearch } from "@repo/next-table";
import type { Facets } from "@repo/services/haivivi";

import { searchSchema } from "../schema";
import type { FigurineListItem } from "../types";
import { columns } from "./columns";
import { Toolbar } from "./toolbar";

type DataTableProps = {
  data: FigurineListItem[];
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
