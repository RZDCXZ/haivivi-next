"use client";

import { DataTable, useDataTableSearch } from "@repo/next-table";
import type { Facets } from "@repo/services/haivivi";

import { searchSchema } from "../schema";
import type { PodcastListItem } from "../types";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

const defaultColumnVisibility = {
  title: true,
  cover: true,
  characters: true,
  description: true,
  openTime: true,
  participantCount: true,
  isPublished: true,
};

type PodcastsDataTableProps = {
  podcasts: PodcastListItem[];
  total: number;
  facets: Facets<"isPublished" | "characters">;
};

export function PodcastsDataTable({
  podcasts,
  total,
  facets,
}: PodcastsDataTableProps) {
  const tableSearch = useDataTableSearch({
    schema: searchSchema,
    facets,
  });

  return (
    <DataTable<PodcastListItem>
      columns={columns}
      data={podcasts}
      defaultColumnVisibility={defaultColumnVisibility}
      rowCount={total}
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
