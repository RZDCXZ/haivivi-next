"use client";

import { ymdhms } from "@repo/lib/lang";
import { type ColumnDef, createColumnHelper } from "@repo/next-table";
import type { Notification } from "@repo/services/haivivi";
import { Badge, DetailLink, Truncatable } from "@repo/ui";
import { AlarmClockIcon } from "lucide-react";

import { NotificationStatusDot } from "@/features/notification";
import { sitemap } from "@/sitemap";
import { DataTableRowActions } from "./data-table-row-actions";

const columnHelper = createColumnHelper<Notification>();

export const columns = [
  columnHelper.accessor("title", {
    header: "标题",
    cell: ({ row }) => {
      const { id, title } = row.original;
      return (
        <DetailLink href={sitemap.settings.notification(id)}>
          <Truncatable>{title}</Truncatable>
        </DetailLink>
      );
    },
    enableHiding: true,
  }),
  columnHelper.accessor("tags", {
    header: "标签",
    cell: ({ getValue }) => {
      const tags = getValue();
      if (!tags || tags.length === 0) {
        return;
      }
      return (
        <div className="flex flex-wrap gap-1">
          {tags.map((tag) => (
            <Badge className="rounded-md" key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
      );
    },
    enableHiding: true,
  }),
  columnHelper.accessor("status", {
    header: "状态",
    cell: ({ getValue }) => <NotificationStatusDot status={getValue()} />,
    enableHiding: true,
    filterFn: (row, id, value) => value === row.getValue(id),
  }),
  columnHelper.accessor("sentAt", {
    header: "发送时间",
    cell: ({ getValue, row }) => {
      const val = getValue();
      if (!val) {
        return <span className="text-muted-foreground text-sm">--</span>;
      }
      return (
        <span className="inline-flex items-center gap-1">
          {ymdhms(val)}
          {row.original.status === "SCHEDULED" && (
            <AlarmClockIcon className="size-3.5 text-yellow-500" />
          )}
        </span>
      );
    },
    enableHiding: true,
  }),
  columnHelper.accessor("targetLabels", {
    header: "收件范围",
    cell: ({ getValue }) => {
      const labels = getValue();
      if (!labels || labels.length === 0) {
        return "全体成员";
      }
      return labels.join(", ");
    },
    enableHiding: true,
  }),
  columnHelper.display({
    id: "actions",
    header: "操作",
    meta: { width: 60 },
    cell: ({ row }) => <DataTableRowActions row={row} />,
  }),
] as ColumnDef<Notification>[];
