"use client";

import type { PresetPrompt } from "@repo/services/haivivi";
import { type ColumnDef, createColumnHelper } from "@repo/ui";

import { DataTableRowActions } from "./data-table-row-actions";

const columnHelper = createColumnHelper<PresetPrompt>();

export const columns = [
  columnHelper.accessor("title", {
    header: "标题",
    cell: ({ getValue }) => {
      const value = getValue();
      return (
        <span className="block max-w-xs truncate" title={value}>
          {value}
        </span>
      );
    },
    enableHiding: true,
  }),
  columnHelper.accessor("content", {
    header: "内容",
    cell: ({ getValue }) => {
      const value = getValue();
      return (
        <span className="block max-w-md truncate" title={value}>
          {value}
        </span>
      );
    },
    enableHiding: true,
  }),
  columnHelper.display({
    id: "actions",
    header: "操作",
    cell: ({ row }) => <DataTableRowActions row={row} />,
  }),
] as ColumnDef<PresetPrompt>[];
