"use client";

import { DataTable, useDataTableSearch } from "@repo/next-table";
import type { Facets } from "@repo/services/haivivi";

import { searchSchema } from "../schema";
import type { AlbumListItem } from "../types";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

type AlbumsDataTableProps = {
  data: AlbumListItem[];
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
