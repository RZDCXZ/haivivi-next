"use client";

import type { ChatTopic, Facets } from "@repo/services/haivivi";
import { DataTable, useDataTableSearch } from "@repo/ui/components/data-table";

import { searchSchema } from "../schema";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

type ChatTopicsDataTableProps = {
  data: ChatTopic[];
  total: number;
  facets: Facets;
};

export function ChatTopicsDataTable({
  data,
  total,
  facets,
}: ChatTopicsDataTableProps) {
  const tableSearch = useDataTableSearch({
    schema: searchSchema,
    facets,
  });

  return (
    <DataTable
      columns={columns}
      data={data}
      defaultColumnVisibility={{
        name: true,
        prompt: true,
        characters: true,
        description: true,
        isPublished: true,
      }}
      rowCount={total}
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
