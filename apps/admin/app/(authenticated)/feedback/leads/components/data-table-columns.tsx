"use client";

import { ymdhms } from "@repo/lib/lang";
import { type ColumnDef, createColumnHelper } from "@repo/next-table";
import type { Lead } from "@repo/services/haivivi";

const columnHelper = createColumnHelper<Lead>();

export const columns = [
  columnHelper.accessor("email", {
    header: "邮箱名",
    meta: { width: 300 },
    enableHiding: true,
  }),
  columnHelper.accessor("createdAt", {
    header: "订阅时间",
    cell: ({ getValue }) => ymdhms(new Date(getValue())),
    meta: { width: 200, displayName: "订阅时间" },
    enableHiding: true,
  }),
] as ColumnDef<Lead>[];
