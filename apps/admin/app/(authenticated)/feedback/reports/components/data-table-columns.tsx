"use client";

import { ymdhms } from "@repo/lib/lang";
import { type ColumnDef, createColumnHelper } from "@repo/next-table";
import type { Feedback } from "@repo/services/haivivi";
import { DetailLink, Truncatable } from "@repo/ui";

import { sitemap } from "@/sitemap";

const columnHelper = createColumnHelper<Feedback>();

export const columns = [
  columnHelper.accessor("content", {
    header: "内容",
    cell: ({ getValue }) => <Truncatable>{getValue()}</Truncatable>,
    enableHiding: true,
  }),
  columnHelper.accessor("phone", {
    header: "联系方式",
    cell: ({ getValue }) => getValue(),
    meta: { width: 200 },
    enableHiding: true,
  }),
  columnHelper.accessor("createdAt", {
    header: "创建时间",
    cell: ({ getValue }) => getValue() && ymdhms(getValue()),
    meta: { width: 200 },
    enableHiding: true,
  }),
  columnHelper.accessor("userId", {
    header: "用户",
    cell: ({ getValue }) => (
      <DetailLink href={sitemap.user(getValue())}>{getValue()}</DetailLink>
    ),
    meta: { width: 110 },
    enableHiding: true,
  }),
] as ColumnDef<Feedback>[];
