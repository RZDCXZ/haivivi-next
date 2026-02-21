"use client";

import type { ChatTopic } from "@repo/services/haivivi";
import { type ColumnDef, createColumnHelper, Switch } from "@repo/ui";
import { CpuIcon } from "lucide-react";
import Link from "next/link";

import { ResourceLink } from "@/components/resource-link";
import { sitemap } from "@/sitemap";
import { DataTableRowActions } from "./data-table-row-actions";

const columnHelper = createColumnHelper<ChatTopic>();

export const columns = [
  columnHelper.accessor("name", {
    header: "名称",
    cell: ({ row }) => {
      const { id, name, avatar, isBuiltin } = row.original;
      return (
        <ResourceLink
          href={sitemap.digitalContent.chatTopic(id)}
          image={avatar}
        >
          <div className="flex min-w-0 items-center gap-1">
            <span className="truncate">{name}</span>
            {isBuiltin && (
              <span title="内置">
                <CpuIcon className="size-4 shrink-0 text-yellow-500" />
              </span>
            )}
          </div>
        </ResourceLink>
      );
    },
    enableHiding: true,
  }),
  columnHelper.accessor("switchPrompt", {
    header: "切换语",
    enableHiding: true,
  }),
  columnHelper.accessor("characters", {
    header: "关联角色",
    cell: ({ row }) => {
      const characters = row.original.characters;
      if (characters.length === 0) {
        return 0;
      }
      return (
        <Link
          className="text-blue-500"
          href={`/digital-content/characters?chatTopicId=${row.original.id}`}
        >
          {characters.length}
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
