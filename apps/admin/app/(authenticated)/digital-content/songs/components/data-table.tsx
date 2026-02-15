"use client";

import type { Facets, Song } from "@repo/services/haivivi";
import { DataTable, useDataTableSearch } from "@repo/ui/components/data-table";
import type { Table } from "@tanstack/react-table";
import { useCallback, useMemo } from "react";

import { searchSchema } from "../schema";
import { columns, type SongRow } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

const defaultColumnVisibility = {
  select: true,
  title: true,
  tags: true,
  author: true,
  albumCount: true,
  updatedAt: true,
  status: true,
};

type SongsDataTableProps = {
  songs: Song[];
  total: number;
  facets: Facets<"tags" | "status">;
  albumCountMap: Record<string, number>;
};

export function SongsDataTable({
  songs,
  total,
  facets,
  albumCountMap,
}: SongsDataTableProps) {
  const tableSearch = useDataTableSearch({
    schema: searchSchema,
    facets,
  });

  // 将 albumCount 合并进每行数据
  const data = useMemo(
    () =>
      songs.map((song) => ({
        ...song,
        albumCount: albumCountMap[song.id] ?? 0,
      })),
    [songs, albumCountMap]
  );

  // 按值稳定化 allTags，避免每次服务端渲染产生新数组导致 filter 下拉重建
  const tagFacets = facets.tags;
  const tagsKey = [...tagFacets.keys()].join(",");
  // biome-ignore lint/correctness/useExhaustiveDependencies: 用 tagsKey 做值比较代替 tagFacets 引用比较
  const allTags = useMemo(() => [...tagFacets.keys()] as string[], [tagsKey]);

  const toolbar = useCallback(
    ({ table }: { table: Table<SongRow> }) => (
      <DataTableToolbar allTags={allTags} table={table} />
    ),
    [allTags]
  );

  return (
    <DataTable<SongRow>
      columns={columns}
      data={data}
      defaultColumnVisibility={defaultColumnVisibility}
      enableRowSelection
      rowCount={total}
      toolbarComponent={toolbar}
      {...tableSearch}
    />
  );
}
