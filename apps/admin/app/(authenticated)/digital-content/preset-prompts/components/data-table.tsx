"use client";

import type { PresetPrompt } from "@repo/services/haivivi";
import { DataTable, useDataTableSearch } from "@repo/ui";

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
