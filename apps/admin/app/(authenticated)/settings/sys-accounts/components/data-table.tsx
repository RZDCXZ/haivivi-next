"use client";

import { DataTable, useDataTableUrlSync } from "@repo/next-table";
import type { User } from "@repo/services/auth";

import { searchSchema } from "../schema";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

const defaultColumnVisibility = {
  username: true,
  name: true,
  phone: true,
  roles: true,
  email: true,
  active: true,
};

type AccountsDataTableProps = {
  users: User[];
};

export function AccountsDataTable({ users }: AccountsDataTableProps) {
  const urlSync = useDataTableUrlSync({ schema: searchSchema });

  return (
    <DataTable
      columns={columns}
      data={users}
      defaultColumnVisibility={defaultColumnVisibility}
      toolbarComponent={DataTableToolbar}
      {...urlSync}
    />
  );
}
