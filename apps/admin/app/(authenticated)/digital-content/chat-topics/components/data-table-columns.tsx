"use client";

import type { ChatTopic } from "@repo/services/haivivi";
import {
  type ColumnDef,
  createColumnHelper,
  Switch,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@repo/ui";
import { CpuIcon } from "lucide-react";
import Link from "next/link";

import { ResourceLink } from "@/components/resource-link";
import { DataTableRowActions } from "./data-table-row-actions";

const columnHelper = createColumnHelper<ChatTopic>();

export const columns = [
  columnHelper.accessor("name", {
    header: "名称",
    cell: ({ row }) => {
      const { id, name, image, isBuiltin } = row.original;
      return (
        <ResourceLink href={`/chat-topic/${id}`} image={image}>
          <div className="flex min-w-0 items-center gap-1">
            <span className="truncate">{name}</span>
            {isBuiltin && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <CpuIcon className="size-4 shrink-0 text-yellow-500" />
                </TooltipTrigger>
                <TooltipContent>内置</TooltipContent>
              </Tooltip>
            )}
          </div>
        </ResourceLink>
      );
    },
    enableHiding: true,
  }),
  columnHelper.accessor("prompt", {
    header: "切换语",
    enableHiding: true,
  }),
  columnHelper.accessor("roles", {
    header: "关联角色",
    cell: ({ row }) => {
      const roles = row.original.roles;
      if (roles.length === 0) {
        return 0;
      }
      return (
        <Link
          className="text-blue-500"
          href={`/digital-content/characters?chatTopicId=${row.original.id}`}
        >
          {roles.length}
        </Link>
      );
    },
    enableHiding: true,
  }),
  columnHelper.accessor("description", {
    header: "简介",
    enableHiding: true,
  }),
  columnHelper.accessor("isPublished", {
    header: "是否上架",
    cell: ({ getValue }) => <Switch checked={getValue()} disabled />,
    enableHiding: true,
  }),
  columnHelper.display({
    id: "actions",
    header: "操作",
    meta: { width: 60 },
    cell: ({ row }) => <DataTableRowActions row={row} />,
  }),
] as ColumnDef<ChatTopic>[];
