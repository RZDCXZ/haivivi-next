"use client";

import { ymdhms } from "@repo/lib/lang";
import type { WishlistItem } from "@repo/services/haivivi";
import { type ColumnDef, createColumnHelper, DetailLink } from "@repo/ui";

const columnHelper = createColumnHelper<WishlistItem>();

export const columns = [
  columnHelper.accessor("name", {
    header: "角色名称",
    cell: ({ getValue }) => getValue(),
    enableHiding: true,
  }),
  columnHelper.accessor("animation", {
    header: "原型",
    cell: ({ getValue }) => getValue(),
    enableHiding: true,
  }),
  columnHelper.accessor("createdAt", {
    header: "创建时间",
    cell: ({ getValue }) => getValue() && ymdhms(getValue()),
    enableHiding: true,
  }),
  columnHelper.accessor((row) => row, {
    id: "userPalid",
    header: "用户",
    cell: ({ row }) => {
      const { userId, user } = row.original;
      return (
        user?.palid && (
          <DetailLink href={`/user/${userId}`}>{user.palid}</DetailLink>
        )
      );
    },
    meta: { width: 80 },
    enableHiding: true,
  }),
] as ColumnDef<WishlistItem>[];
