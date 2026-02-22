"use client";

import type { Album, Facets } from "@repo/services/haivivi";
import { DataTable, useDataTableSearch } from "@repo/ui/components/data-table";

import { searchSchema } from "../schema";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

type AlbumsDataTableProps = {
  data: Album[];
  total: number;
  facets: Facets;
};

const defaultColumnVisibility = {
  title: true,
  cover: true,
  suitableAge: true,
  description: true,
  audioTracks: true,
  characters: true,
  isPublished: true,
};

export function AlbumsDataTable({ data, total, facets }: AlbumsDataTableProps) {
  const tableSearch = useDataTableSearch({
    schema: searchSchema,
    facets,
  });

  return (
    <DataTable
      columns={columns}
      data={data}
      defaultColumnVisibility={defaultColumnVisibility}
      rowCount={total}
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
