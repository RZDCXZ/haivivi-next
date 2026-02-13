"use client";

import type { Tag } from "@repo/services/haivivi";
import { DataTable, useDataTableSearch } from "@repo/ui/components/data-table";

import { searchSchema } from "../schema";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

type TagsDataTableProps = {
  tags: Tag[];
  total: number;
};

export function TagsDataTable({ tags, total }: TagsDataTableProps) {
  const tableSearch = useDataTableSearch({
    schema: searchSchema,
  });

  return (
    <DataTable
      columns={columns}
      data={tags}
      defaultColumnVisibility={{
        name: true,
        color: true,
        tagPreview: true,
        otherLanguages: false,
      }}
      rowCount={total}
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
