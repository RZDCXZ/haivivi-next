"use client";

import type { AudioTrackWithIncludes, Facets } from "@repo/services/haivivi";
import { DataTable, useDataTableSearch } from "@repo/ui/components/data-table";
import type { Table } from "@tanstack/react-table";
import { useCallback, useMemo } from "react";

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

  const tagFacets = facets.tags;
  const tagsKey = [...tagFacets.keys()].join(",");
  // biome-ignore lint/correctness/useExhaustiveDependencies: 用 tagsKey 做值比较代替 tagFacets 引用比较
  const allTags = useMemo(() => [...tagFacets.keys()] as string[], [tagsKey]);

  const toolbar = useCallback(
    ({ table }: { table: Table<AudioTrackRow> }) => (
      <DataTableToolbar allTags={allTags} table={table} />
    ),
    [allTags]
  );

  return (
    <DataTable<AudioTrackRow>
      columns={columns}
      data={tracks}
      defaultColumnVisibility={defaultColumnVisibility}
      enableRowSelection
      rowCount={total}
      toolbarComponent={toolbar}
      {...tableSearch}
    />
  );
}
