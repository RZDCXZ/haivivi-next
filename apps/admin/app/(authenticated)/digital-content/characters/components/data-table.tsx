"use client";

import type { CharacterListItem, Facets } from "@repo/services/haivivi";
import { DataTable, useDataTableSearch } from "@repo/ui/components/data-table";

import { searchSchema } from "../schema";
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
