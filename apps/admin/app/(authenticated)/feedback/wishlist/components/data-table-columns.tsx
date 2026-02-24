"use client";

import { ymdhms } from "@repo/lib/lang";
import { type ColumnDef, createColumnHelper } from "@repo/next-table";
import type { WishlistItem } from "@repo/services/haivivi";
import { DetailLink } from "@repo/ui";

import { sitemap } from "@/sitemap";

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
  columnHelper.accessor("userId", {
    header: "用户",
    cell: ({ getValue }) => (
      <DetailLink href={sitemap.user(getValue())}>{getValue()}</DetailLink>
    ),
    meta: { width: 80 },
    enableHiding: true,
  }),
] as ColumnDef<WishlistItem>[];
