"use client";

import { type ColumnDef, createColumnHelper } from "@repo/next-table";
import type { PodcastWithIncludes } from "@repo/services/haivivi";
import { Avatar, AvatarFallback, AvatarImage, DetailLink } from "@repo/ui";

import { PublishSwitch } from "@/features/common";
import { sitemap } from "@/sitemap";
import { updatePodcastAction } from "../actions";
import { PodcastRowActions } from "./data-table-row-actions";

export type PodcastRow = PodcastWithIncludes<{ characters: true }>;

const columnHelper = createColumnHelper<PodcastRow>();

export const columns = [
  columnHelper.accessor("title", {
    header: "标题",
    cell: ({ row }) => (
      <DetailLink
        className={row.original.isPublished ? "" : "text-muted-foreground"}
        href={sitemap.digitalContent.podcast(row.original.id)}
      >
        {row.original.title}
      </DetailLink>
    ),
    enableHiding: true,
  }),
  columnHelper.accessor("cover", {
    header: "封面",
    cell: ({ getValue }) => (
      <Avatar className="h-7 w-7">
        <AvatarImage src={getValue() ?? undefined} />
        <AvatarFallback />
      </Avatar>
    ),
    enableHiding: true,
  }),
  columnHelper.accessor("characters", {
    header: "关联角色",
    cell: ({ getValue, row }) => {
      const characters = getValue();
      const names = characters.map((character) => character.name).join("、");
      return (
        <a
          className="text-primary underline-offset-4 hover:underline"
          href={`/digital-content/characters?podcastIds=${row.original.id}`}
          title={names}
        >
          {characters.length}
        </a>
      );
    },
    enableColumnFilter: true,
    filterFn: (row, _columnId, filterValue: string[]) => {
      if (!filterValue || filterValue.length === 0) {
        return true;
      }
      const characters = row.getValue<PodcastRow["characters"]>("characters");
      const characterIds = characters.map((character) => character.id);
      return filterValue.some((id) => characterIds.includes(id));
    },
    enableHiding: true,
  }),
  columnHelper.accessor("description", {
    header: "简介",
    enableHiding: true,
  }),
  columnHelper.accessor("startTime", {
    id: "openTime",
    header: "开放时间",
    meta: { displayName: "开放时间" },
    cell: ({ row }) => {
      const fmt = (d: Date) =>
        `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
      return `${fmt(row.original.startTime)}-${fmt(row.original.endTime)}`;
    },
    enableHiding: true,
  }),
  columnHelper.accessor("participantCount", {
    header: "参与人数",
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
            updatePodcastAction(row.original.id, { isPublished: checked })
          }
        />
      </div>
    ),
    enableColumnFilter: true,
    enableHiding: true,
  }),
  columnHelper.display({
    id: "actions",
    header: "操作",
    meta: { width: 60 },
    cell: ({ row }) => <PodcastRowActions row={row} />,
  }),
] as ColumnDef<PodcastRow>[];
