"use client";

import type { Facets, Notification } from "@repo/services/haivivi";
import { DataTable, useDataTableSearch } from "@repo/ui/components/data-table";

import { searchSchema } from "../schema";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

const defaultColumnVisibility = {
  title: true,
  createdAt: true,
  tags: true,
  status: true,
  sentAt: true,
  targetLabels: true,
};

type NotificationsDataTableProps = {
  notifications: Notification[];
  total: number;
  facets: Facets<"status">;
};

export function NotificationsDataTable({
  notifications,
  total,
  facets,
}: NotificationsDataTableProps) {
  const tableSearch = useDataTableSearch({
    schema: searchSchema,
    facets,
  });

  return (
    <DataTable
      columns={columns}
      data={notifications}
      defaultColumnVisibility={defaultColumnVisibility}
      rowCount={total}
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
