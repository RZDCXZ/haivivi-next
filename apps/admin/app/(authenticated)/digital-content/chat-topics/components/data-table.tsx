"use client";

import { DataTable, useDataTableSearch } from "@repo/next-table";
import type { Facets } from "@repo/services/haivivi";

import { searchSchema } from "../schema";
import type { ChatTopicListItem } from "../types";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

type ChatTopicsDataTableProps = {
  data: ChatTopicListItem[];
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
      rowCount={total}
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
