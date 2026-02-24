"use client";

import type { Facets, Notification } from "@repo/services/haivivi";
import { DataTable, useDataTableSearch } from "@repo/ui";

import { searchSchema } from "../schema";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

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
      rowCount={total}
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
