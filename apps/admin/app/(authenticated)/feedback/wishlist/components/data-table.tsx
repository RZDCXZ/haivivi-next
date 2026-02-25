"use client";

import { DataTable, useDataTableSearch } from "@repo/next-table";
import type { Wishlist } from "@repo/services/haivivi";

import { searchSchema } from "../schema";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

type WishlistDataTableProps = {
  wishlists: Wishlist[];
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
