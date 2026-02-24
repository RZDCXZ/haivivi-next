"use client";

import { DataTable, useDataTableSearch } from "@repo/next-table";
import type { Feedback } from "@repo/services/haivivi";

import { searchSchema } from "../schema";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

const defaultColumnVisibility = {
  content: true,
  phone: true,
  createdAt: true,
  uid: true,
};

type FeedbackDataTableProps = {
  feedbacks: Feedback[];
  total: number;
};

export function FeedbackDataTable({
  feedbacks,
  total,
}: FeedbackDataTableProps) {
  const tableSearch = useDataTableSearch({ schema: searchSchema });

  return (
    <DataTable
      columns={columns}
      data={feedbacks}
      defaultColumnVisibility={defaultColumnVisibility}
      rowCount={total}
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
