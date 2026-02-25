"use client";

import { DataTable, useDataTableSearch } from "@repo/next-table";
import type { Facets } from "@repo/services/haivivi";

import { searchSchema } from "../schema";
import type { CharacterListItem } from "../types";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

const defaultColumnVisibility = {
  name: true,
  type: true,
  keywords: false,
  tags: true,
  otherLanguages: false,
  productSeries: true,
  voices: false,
  triggers: true,
  figurines: true,
  chatTopics: true,
  albums: true,
  podcasts: true,
  isPublished: true,
  actions: true,
};

type CharactersDataTableProps = {
  data: CharacterListItem[];
  total: number;
  facets: Facets<"type" | "isPublished">;
};

export function CharactersDataTable({
  data,
  total,
  facets,
}: CharactersDataTableProps) {
  const tableSearch = useDataTableSearch({
    schema: searchSchema,
    facets,
  });

  return (
    <DataTable<CharacterListItem>
      columns={columns}
      data={data}
      defaultColumnVisibility={defaultColumnVisibility}
      rowCount={total}
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
