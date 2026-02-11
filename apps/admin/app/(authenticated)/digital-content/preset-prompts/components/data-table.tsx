"use client";

import type { PresetPrompt } from "@repo/services/haivivi";
import { DataTable, useDataTableSearch } from "@repo/ui/components/data-table";

import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

type PromptsDataTableProps = {
  prompts: PresetPrompt[];
  total: number;
};

export function PromptsDataTable({ prompts, total }: PromptsDataTableProps) {
  const tableSearch = useDataTableSearch();

  return (
    <DataTable
      className="[&_td:last-child]:w-[60px] [&_th:last-child]:w-[60px]"
      columns={columns}
      data={prompts}
      defaultColumnVisibility={{
        title: true,
        content: true,
      }}
      rowCount={total}
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
