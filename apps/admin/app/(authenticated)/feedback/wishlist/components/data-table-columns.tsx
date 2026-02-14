"use client";

import { ymdhms } from "@repo/lib/lang";
import type { WishlistItem } from "@repo/services/haivivi";
import {
  type ColumnDef,
  createColumnHelper,
  DetailLink,
  Truncatable,
} from "@repo/ui";

const columnHelper = createColumnHelper<WishlistItem>();

export const columns = [
  columnHelper.accessor("name", {
    header: "角色名称",
    cell: ({ getValue }) => <Truncatable>{getValue()}</Truncatable>,
    enableHiding: true,
  }),
  columnHelper.accessor("animation", {
    header: "原型",
    cell: ({ getValue }) => <Truncatable>{getValue()}</Truncatable>,
    enableHiding: true,
  }),
  columnHelper.accessor("createdAt", {
    header: "创建时间",
    cell: ({ getValue }) => (
      <Truncatable>{ymdhms(getValue()) || "--"}</Truncatable>
    ),
    enableHiding: true,
  }),
  columnHelper.accessor((row) => row, {
    id: "userPalid",
    header: "用户",
    cell: ({ row }) => {
      const { userId, user } = row.original;
      if (!user?.palid) {
        return <span className="text-muted-foreground/60">--</span>;
      }
      return (
        <DetailLink
          className="text-primary hover:underline"
          href={`/user/${userId}`}
        >
          <Truncatable className="max-w-[76px]">{user.palid}</Truncatable>
        </DetailLink>
      );
    },
    meta: { width: 100 },
    enableHiding: true,
  }),
] as ColumnDef<WishlistItem>[];
