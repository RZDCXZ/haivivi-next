"use client";

import type { Facets, Figurine } from "@repo/services/haivivi";
import {
  DataTable as BaseDataTable,
  useDataTableSearch,
} from "@repo/ui/components/data-table";

import { searchSchema } from "../schema";
import { columns } from "./columns";
import { Toolbar } from "./toolbar";

type DataTableProps = {
  data: Figurine[];
  total: number;
  facets: Facets;
};

export function DataTable({ data, total, facets }: DataTableProps) {
  const tableSearch = useDataTableSearch({
    schema: searchSchema,
    facets,
  });

  return (
    <BaseDataTable
      columns={columns}
      data={data}
      defaultColumnVisibility={{
        name: true,
        figure: true,
        cover: true,
        avatar: true,
        characterId: true,
        createdAt: true,
        updatedAt: true,
      }}
      rowCount={total}
      toolbarComponent={Toolbar}
      {...tableSearch}
    />
  );
}
