"use client";

import type { WishlistItem } from "@repo/services/haivivi";
import { DataTable, useDataTableSearch } from "@repo/ui/components/data-table";

import { searchSchema } from "../schema";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

type WishlistDataTableProps = {
  wishlists: WishlistItem[];
  total: number;
};

export function WishlistDataTable({
  wishlists,
  total,
}: WishlistDataTableProps) {
  const tableSearch = useDataTableSearch({ schema: searchSchema });

  return (
    <DataTable
      columns={columns}
      data={wishlists}
      defaultColumnVisibility={{
        name: true,
        animation: true,
        createdAt: true,
        uid: true,
      }}
      rowCount={total}
      tableFixed
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
