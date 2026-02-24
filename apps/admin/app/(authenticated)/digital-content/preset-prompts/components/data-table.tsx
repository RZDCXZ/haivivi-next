"use client";

import { DataTable, useDataTableSearch } from "@repo/next-table";
import type { PresetPrompt } from "@repo/services/haivivi";

import { searchSchema } from "../schema";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

type PromptsDataTableProps = {
  prompts: PresetPrompt[];
  total: number;
};

export function PromptsDataTable({ prompts, total }: PromptsDataTableProps) {
  const tableSearch = useDataTableSearch({
    schema: searchSchema,
  });

  return (
    <DataTable
      columns={columns}
      data={prompts}
      rowCount={total}
      tableFixed
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
