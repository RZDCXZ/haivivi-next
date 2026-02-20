"use client";

import type { AudioTrackWithIncludes, Facets } from "@repo/services/haivivi";
import { DataTable, useDataTableSearch } from "@repo/ui/components/data-table";

import { searchSchema } from "../schema";
import { type AudioTrackRow, columns } from "./data-table-columns";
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
  tracks: AudioTrackWithIncludes<{ albums: true }>[];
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
    <DataTable<AudioTrackRow>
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
