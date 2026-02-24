"use client";

import { type ColumnDef, createColumnHelper } from "@repo/next-table";
import type { PresetPrompt } from "@repo/services/haivivi";
import { Truncatable } from "@repo/ui";

import { DataTableRowActions } from "./data-table-row-actions";

const columnHelper = createColumnHelper<PresetPrompt>();

export const columns = [
  columnHelper.accessor("title", {
    header: "标题",
    cell: ({ getValue }) => <Truncatable>{getValue()}</Truncatable>,
    meta: { width: 270 },
    enableHiding: true,
  }),
  columnHelper.accessor("content", {
    header: "内容",
    cell: ({ getValue }) => <Truncatable>{getValue()}</Truncatable>,
    enableHiding: true,
  }),
  columnHelper.display({
    id: "actions",
    header: "操作",
    meta: { width: 60 },
    cell: ({ row }) => <DataTableRowActions row={row} />,
  }),
] as ColumnDef<PresetPrompt>[];
