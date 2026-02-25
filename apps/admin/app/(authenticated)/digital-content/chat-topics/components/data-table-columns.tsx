"use client";

import { type ColumnDef, createColumnHelper } from "@repo/next-table";
import { CpuIcon } from "lucide-react";
import Link from "next/link";

import { ResourceLink } from "@/components/resource-link";
import { PublishSwitch } from "@/features/common";
import { sitemap } from "@/sitemap";
import { updateChatTopicAction } from "../actions";
import type { ChatTopicListItem } from "../types";
import { DataTableRowActions } from "./data-table-row-actions";

const columnHelper = createColumnHelper<ChatTopicListItem>();

export const columns = [
  columnHelper.accessor("name", {
    header: "名称",
    cell: ({ row }) => {
      const { id, name, avatar, isBuiltin, isPublished } = row.original;
      return (
        <ResourceLink
          href={sitemap.digitalContent.chatTopic(id)}
          image={avatar}
          muted={!isPublished}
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
          href={`/digital-content/characters?chatTopicIds=${row.original.id}`}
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
    header: () => <div className="text-center">是否上架</div>,
    meta: { displayName: "是否上架", width: 80 },
    cell: ({ getValue, row }) => (
      <div className="flex w-full justify-center">
        <PublishSwitch
          checked={getValue()}
          onToggle={(checked) =>
            updateChatTopicAction(row.original.id, { isPublished: checked })
          }
        />
      </div>
    ),
    enableHiding: true,
  }),
  columnHelper.display({
    id: "actions",
    header: "操作",
    meta: { width: 60 },
    cell: ({ row }) => <DataTableRowActions row={row} />,
  }),
] as ColumnDef<ChatTopicListItem>[];
