"use client";

import {
  type ColumnDef,
  createColumnHelper,
  MediaCell,
} from "@repo/next-table";
import { DetailLink, Switch } from "@repo/ui";
import Link from "next/link";

import type { AlbumListItem } from "../types";
import { DataTableRowActions } from "./data-table-row-actions";

const columnHelper = createColumnHelper<AlbumListItem>();

export const columns = [
  columnHelper.accessor("title", {
    header: "名称",
    cell: ({ row }) => {
      const { id, title } = row.original;
      return <DetailLink href={`/album/${id}`}>{title}</DetailLink>;
    },
    enableHiding: true,
  }),
  columnHelper.accessor("cover", {
    header: "封面",
    cell: ({ row }) => <MediaCell image={row.original.cover} />,
    enableHiding: true,
  }),
  columnHelper.accessor("suitableAge", {
    header: "适合年龄",
    cell: ({ getValue }) => getValue(),
    enableHiding: true,
  }),
  columnHelper.accessor("description", {
    header: "介绍",
    cell: ({ getValue }) => getValue(),
    enableHiding: true,
  }),
  columnHelper.accessor("audioTracks", {
    header: "曲目",
    cell: ({ row }) => row.original.audioTracks.length,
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
          href={`/digital-content/characters?albumIds=${row.original.id}`}
        >
          {characters.length}
        </Link>
      );
    },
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
] as ColumnDef<AlbumListItem>[];
