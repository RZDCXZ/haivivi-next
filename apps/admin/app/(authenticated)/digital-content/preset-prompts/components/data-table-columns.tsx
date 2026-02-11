"use client";

import type { PresetPrompt } from "@repo/services/haivivi";
import { type ColumnDef, createColumnHelper, Truncatable } from "@repo/ui";

import { DataTableRowActions } from "./data-table-row-actions";

const columnHelper = createColumnHelper<PresetPrompt>();

export const columns = [
  columnHelper.accessor("title", {
    header: "标题",
    cell: ({ getValue }) => (
      <Truncatable className="max-w-xs">{getValue()}</Truncatable>
    ),
    enableHiding: true,
  }),
  columnHelper.accessor("content", {
    header: "内容",
    cell: ({ getValue }) => (
      <Truncatable className="max-w-md">{getValue()}</Truncatable>
    ),
    enableHiding: true,
  }),
  columnHelper.display({
    id: "actions",
    header: "操作",
    cell: ({ row }) => <DataTableRowActions row={row} />,
  }),
] as ColumnDef<PresetPrompt>[];
