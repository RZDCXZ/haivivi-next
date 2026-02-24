"use client";

import { DataTable, useDataTableSearch } from "@repo/next-table";
import type { Tag } from "@repo/services/haivivi";

import { searchSchema } from "../schema";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

const defaultColumnVisibility = { otherLanguages: false };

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
      defaultColumnVisibility={defaultColumnVisibility}
      rowCount={total}
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
