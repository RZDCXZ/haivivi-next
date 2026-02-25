"use client";

import { DataTable, useDataTableSearch } from "@repo/next-table";
import type { Facets } from "@repo/services/haivivi";

import { searchSchema } from "../schema";
import type { AudioTrackListItem } from "../types";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

const defaultColumnVisibility = {
  select: true,
  title: true,
  tags: true,
  artist: true,
  albums: true,
  updatedAt: true,
  isPublished: true,
};

type AudioTracksDataTableProps = {
  tracks: AudioTrackListItem[];
  total: number;
  facets: Facets<"tags" | "isPublished">;
};

export function AudioTracksDataTable({
  tracks,
  total,
  facets,
}: AudioTracksDataTableProps) {
  const tableSearch = useDataTableSearch({
    schema: searchSchema,
    facets,
  });

  return (
    <DataTable<AudioTrackListItem>
      columns={columns}
      data={tracks}
      defaultColumnVisibility={defaultColumnVisibility}
      enableRowSelection
      rowCount={total}
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
