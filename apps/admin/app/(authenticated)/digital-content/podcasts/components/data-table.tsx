"use client";

import type { Facets, PodcastWithIncludes } from "@repo/services/haivivi";
import { DataTable, useDataTableSearch } from "@repo/ui/components/data-table";

import { searchSchema } from "../schema";
import { columns, type PodcastRow } from "./data-table-columns";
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
  podcasts: PodcastWithIncludes<{ characters: true }>[];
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
    <DataTable<PodcastRow>
      columns={columns}
      data={podcasts}
      defaultColumnVisibility={defaultColumnVisibility}
      rowCount={total}
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
