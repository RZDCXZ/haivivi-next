"use client";

import { DataTable, useDataTableSearch } from "@repo/next-table";
import type { WishlistItem } from "@repo/services/haivivi";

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
      rowCount={total}
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
