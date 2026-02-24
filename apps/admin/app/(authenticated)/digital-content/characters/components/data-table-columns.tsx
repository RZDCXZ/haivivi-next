"use client";

import { type ColumnDef, createColumnHelper } from "@repo/next-table";
import type { CharacterListItem } from "@repo/services/haivivi";
import { Badge, DetailLink } from "@repo/ui";
import { CpuIcon } from "lucide-react";
import Link from "next/link";

import { ResourceLink } from "@/components/resource-link";
import { characterTypeLabels } from "@/features/character";
import { PublishSwitch } from "@/features/common";
import { sitemap } from "@/sitemap";
import { updateCharacterAction } from "../actions";
import { DataTableRowActions } from "./data-table-row-actions";

const columnHelper = createColumnHelper<CharacterListItem>();

function CountLink({ href, value }: { href: string; value: number }) {
  if (value === 0) {
    return <span>{value}</span>;
  }
  return (
    <Link className="text-blue-500" href={href}>
      {value}
    </Link>
  );
}

export const columns = [
  columnHelper.accessor("name", {
    header: "名称",
    cell: ({ row }) => {
      const { id, name, avatar, isBuiltin, isPublished } = row.original;
      return (
        <ResourceLink
          href={sitemap.digitalContent.characterInfo(id)}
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
  columnHelper.accessor("type", {
    header: "类型",
    cell: ({ getValue }) => characterTypeLabels[getValue()] ?? getValue(),
    enableHiding: true,
    enableColumnFilter: true,
  }),
  columnHelper.accessor("keywords", {
    header: "搜索关键字",
    enableHiding: true,
  }),
  columnHelper.accessor("tags", {
    header: "标签",
    cell: ({ getValue }) => {
      const tags = getValue();
      return (
        <div className="flex flex-nowrap gap-1">
          {tags.map((tag) => (
            <Badge
              className="shrink-0 rounded-md px-4 py-[3px]"
              key={tag.id}
              style={{
                backgroundColor: tag.color,
                color: "#FFFFFF",
              }}
            >
              {tag.name}
            </Badge>
          ))}
        </div>
      );
    },
    enableHiding: true,
  }),
  columnHelper.accessor("otherLanguages", {
    header: "其他语言",
    cell: ({ getValue }) => getValue().join("、"),
    enableHiding: true,
  }),
  columnHelper.accessor("_count.productSeries", {
    id: "productSeries",
    header: "关联产品系列",
    cell: ({ row, getValue }) => (
      <CountLink
        href={`/products/series?characters=${row.original.id}`}
        value={getValue()}
      />
    ),
    enableHiding: true,
  }),
  columnHelper.accessor("voices", {
    id: "voices",
    header: "声音资源",
    cell: ({ getValue }) => {
      const voices = getValue();
      if (voices.length === 0) {
        return null;
      }
      const voice = voices[0];
      return (
        <DetailLink
          className="text-blue-500"
          href={sitemap.digitalContent.voice(voice.id)}
        >
          {voice.name}
        </DetailLink>
      );
    },
    enableHiding: true,
  }),
  columnHelper.accessor("_count.triggers", {
    id: "triggers",
    header: "触发器",
    cell: ({ row, getValue }) => (
      <CountLink
        href={sitemap.digitalContent.characterTriggers(row.original.id)}
        value={getValue()}
      />
    ),
    enableHiding: true,
  }),
  columnHelper.accessor("_count.figurines", {
    id: "figurines",
    header: "小塑像",
    cell: ({ row, getValue }) => (
      <CountLink
        href={sitemap.digitalContent.characterFigurines(row.original.id)}
        value={getValue()}
      />
    ),
    enableHiding: true,
  }),
  columnHelper.accessor("_count.chatTopics", {
    id: "chatTopics",
    header: "聊天主题",
    cell: ({ row, getValue }) => (
      <CountLink
        href={sitemap.digitalContent.chatTopics({
          characters: row.original.id,
        })}
        value={getValue()}
      />
    ),
    enableHiding: true,
  }),
  columnHelper.accessor("_count.albums", {
    id: "albums",
    header: "专辑",
    cell: ({ row, getValue }) => (
      <CountLink
        href={`/digital-content/albums?characters=${row.original.id}`}
        value={getValue()}
      />
    ),
    enableHiding: true,
  }),
  columnHelper.accessor("_count.podcasts", {
    id: "podcasts",
    header: "播客",
    cell: ({ row, getValue }) => (
      <CountLink
        href={`/digital-content/podcasts?characters=${row.original.id}`}
        value={getValue()}
      />
    ),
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
            updateCharacterAction(row.original.id, { isPublished: checked })
          }
        />
      </div>
    ),
    enableHiding: true,
    enableColumnFilter: true,
  }),
  columnHelper.display({
    id: "actions",
    header: "操作",
    meta: { width: 60 },
    cell: ({ row }) => <DataTableRowActions row={row} />,
    enableHiding: true,
  }),
] as ColumnDef<CharacterListItem>[];
