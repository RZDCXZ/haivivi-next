"use client";

import { ymdhms } from "@repo/lib/lang";
import type { Figurine } from "@repo/services/haivivi";
import { type ColumnDef, createColumnHelper } from "@repo/ui";
import { MediaCell } from "@repo/ui/components/data-table";

import { sitemap } from "@/sitemap";
import { RowActions } from "./row-actions";

const columnHelper = createColumnHelper<Figurine>();

export const columns = [
  columnHelper.accessor("name", {
    header: "名称",
    cell: ({ row }) => {
      const { id, name, isBuiltin } = row.original;
      return (
        <MediaCell
          href={sitemap.digitalContent.figurine(id)}
          showBuiltinIcon={isBuiltin}
          text={name}
        />
      );
    },
    enableHiding: true,
  }),
  columnHelper.accessor("figure", {
    id: "figure",
    header: "形象",
    cell: ({ row }) => <MediaCell image={row.original.figure} />,
    enableHiding: true,
  }),
  columnHelper.accessor("cover", {
    header: "封面",
    cell: ({ row }) => <MediaCell image={row.original.cover} />,
    enableHiding: true,
  }),
  columnHelper.accessor("avatar", {
    header: "头像",
    cell: ({ row }) => <MediaCell image={row.original.avatar} />,
    enableHiding: true,
  }),
  columnHelper.accessor("characterId", {
    id: "characterId",
    header: "角色",
    cell: ({ row }) => {
      const character = row.original.character;
      return (
        <MediaCell
          href={
            character
              ? sitemap.digitalContent.character(character.id)
              : undefined
          }
          text={character?.name ?? row.original.characterId}
        />
      );
    },
    enableHiding: true,
  }),
  columnHelper.accessor("createdAt", {
    header: "创建时间",
    cell: ({ getValue }) => ymdhms(getValue()),
    enableHiding: true,
  }),
  columnHelper.accessor("updatedAt", {
    header: "更新时间",
    cell: ({ getValue }) => ymdhms(getValue()),
    enableHiding: true,
  }),
  columnHelper.display({
    id: "actions",
    header: "操作",
    meta: { width: 60 },
    cell: ({ row }) => <RowActions figurine={row.original} />,
  }),
] as ColumnDef<Figurine>[];
