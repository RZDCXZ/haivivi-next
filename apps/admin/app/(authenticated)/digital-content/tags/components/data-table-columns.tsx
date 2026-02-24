"use client";

import { type ColumnDef, createColumnHelper } from "@repo/next-table";
import type { Tag } from "@repo/services/haivivi";
import { Badge, Truncatable } from "@repo/ui";

import { DataTableRowActions } from "./data-table-row-actions";

const columnHelper = createColumnHelper<Tag>();

export const columns = [
  columnHelper.accessor("name", {
    header: "名称",
    cell: ({ getValue }) => <Truncatable>{getValue()}</Truncatable>,
    enableHiding: true,
  }),
  columnHelper.accessor("color", {
    header: "颜色",
    cell: ({ getValue }) => {
      const color = getValue();
      return (
        <div
          className="size-4 rounded"
          style={{ backgroundColor: color }}
          title={color}
        />
      );
    },
    enableHiding: true,
  }),
  columnHelper.accessor((row) => row, {
    id: "tagPreview",
    header: "标签",
    cell: ({ row }) => {
      const tag = row.original;
      return (
        <Badge
          className="rounded-md px-4 py-[3px]"
          style={{
            backgroundColor: tag.color,
            color: "#FFFFFF",
          }}
        >
          {tag.name}
        </Badge>
      );
    },
    enableHiding: true,
  }),
  columnHelper.accessor(() => null, {
    id: "otherLanguages",
    header: "其他语言",
    cell: () => {
      // 显示空值占位
      return <span className="text-muted-foreground text-sm">--</span>;
    },
    enableHiding: true,
  }),
  columnHelper.display({
    id: "actions",
    header: "操作",
    meta: { width: 60 },
    cell: ({ row }) => <DataTableRowActions row={row} />,
  }),
] as ColumnDef<Tag>[];
