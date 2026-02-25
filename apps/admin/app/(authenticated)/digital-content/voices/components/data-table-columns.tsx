"use client";

import { createColumnHelper } from "@repo/next-table";
import {
  AudioPlayButton,
  Avatar,
  AvatarFallback,
  AvatarImage,
  DetailLink,
  Switch,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  Truncatable,
} from "@repo/ui";
import type { ColumnDef } from "@tanstack/react-table";
import { AlertCircleIcon, MicIcon, Volume2Icon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { togglePublishedAction } from "../actions";
import type { VoiceListItem } from "../types";
import { DataTableRowActions } from "./data-table-row-actions";

const columnHelper = createColumnHelper<VoiceListItem>();

const SAMPLE_KEY_PREFIX = "sample-";
const DEMO_KEY_PREFIX = "demo-";

function AuthorCell({ voice }: { voice: VoiceListItem }) {
  const fallback = useMemo(() => {
    const text = voice.authorName?.trim() || "?";
    return text.slice(0, 1).toUpperCase();
  }, [voice.authorName]);

  return (
    <div className="flex items-center gap-2">
      <Avatar className="size-6">
        {voice.authorAvatarUrl ? (
          <AvatarImage
            alt={voice.authorName ?? ""}
            src={voice.authorAvatarUrl ?? undefined}
          />
        ) : null}
        <AvatarFallback className="text-xs">{fallback}</AvatarFallback>
      </Avatar>
      <span className="truncate">{voice.authorName}</span>
    </div>
  );
}

function SampleCell({ voice }: { voice: VoiceListItem }) {
  const audioKey = useMemo(() => `${SAMPLE_KEY_PREFIX}${voice.id}`, [voice.id]);
  return (
    <AudioPlayButton
      audioKey={audioKey}
      className="h-8 w-8"
      idleIcon={<MicIcon className="size-4 text-primary" strokeWidth={1.5} />}
      onPlayError={() => toast.error("播放失败")}
      playingIcon={
        <MicIcon
          className="size-4 animate-pulse text-green-600"
          strokeWidth={1.5}
        />
      }
      renderWhenNoUrl
      title="试听"
      url={voice.originalVoice}
    />
  );
}

function DemoTextCell({ voice }: { voice: VoiceListItem }) {
  const audioKey = useMemo(() => `${DEMO_KEY_PREFIX}${voice.id}`, [voice.id]);
  return (
    <div className="flex items-center gap-2">
      <Truncatable>{voice.showcase}</Truncatable>
      <AudioPlayButton
        audioKey={audioKey}
        className="h-7 w-7 shrink-0"
        idleIcon={
          <Volume2Icon className="size-4 text-primary" strokeWidth={1.5} />
        }
        onPlayError={() => toast.error("播放失败")}
        playingIcon={
          <span className="relative inline-flex">
            <Volume2Icon className="size-4 text-green-600" strokeWidth={1.5} />
            <Volume2Icon
              aria-hidden
              className="absolute inset-0 size-4 animate-ping text-green-600 opacity-75"
              strokeWidth={1.5}
            />
          </span>
        }
        title="播放演示语音"
        url={voice.showcaseAudio}
      />
    </div>
  );
}

function ExternalModelCell({ voice }: { voice: VoiceListItem }) {
  if (voice.status === "PENDING") {
    return <span className="text-muted-foreground/60">未开始</span>;
  }
  if (voice.status === "GENERATING") {
    return (
      <span className="flex items-center gap-2 text-muted-foreground">
        生成中
      </span>
    );
  }
  if (voice.status === "ERROR") {
    const message = voice.statusMessage?.trim() || "未知错误";
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="inline-flex cursor-help items-center gap-2 text-destructive">
            <AlertCircleIcon aria-hidden className="size-4 shrink-0" />
            生成错误
          </span>
        </TooltipTrigger>
        <TooltipContent className="max-w-xs" side="top">
          {message}
        </TooltipContent>
      </Tooltip>
    );
  }
  return <span className="truncate">{voice.externalModelId || "--"}</span>;
}

function RoleCell({ voice }: { voice: VoiceListItem }) {
  const character = voice.character;
  const name = character?.name ?? null;
  if (!(name && character)) {
    return <span className="text-muted-foreground/60">--</span>;
  }

  const isUnpublished = character.isPublished === false;

  return (
    <div className="flex flex-col gap-0.5">
      <DetailLink
        className={`text-left text-sm ${isUnpublished ? "text-muted-foreground" : "text-primary"}`}
        href={`/character/${character.id}/info`}
      >
        {name}
      </DetailLink>
    </div>
  );
}

function PublishedSwitchCell({ voice }: { voice: VoiceListItem }) {
  const router = useRouter();
  const [value, setValue] = useState(voice.published);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    setValue(voice.published);
  }, [voice.published]);

  return (
    <div className="flex items-center">
      <Switch
        checked={value}
        disabled={pending}
        onCheckedChange={async (next) => {
          setValue(next);
          setPending(true);
          const result = await togglePublishedAction(voice.id, next);
          setPending(false);

          if (result.success) {
            toast.success(`已${next ? "上架" : "下架"}`);
            router.refresh();
            return;
          }

          // 回滚
          setValue(!next);
          toast.error(result.error || "操作失败");
        }}
      />
    </div>
  );
}

export const columns = [
  columnHelper.accessor("name", {
    header: "名称",
    meta: { width: 240 },
    enableHiding: true,
    cell: ({ row, getValue }) => {
      const isUnpublished = row.original.published === false;
      return (
        <DetailLink
          className={`truncate font-medium ${isUnpublished ? "text-muted-foreground" : "text-primary"}`}
          href={`/voice/${row.original.id}/info`}
        >
          {getValue()}
        </DetailLink>
      );
    },
  }),
  columnHelper.accessor((row) => row.authorName, {
    id: "author",
    header: "作者",
    meta: { width: 140 },
    enableHiding: true,
    cell: ({ row }) => <AuthorCell voice={row.original} />,
  }),
  columnHelper.accessor((row) => row.originalVoice, {
    id: "sample",
    header: "原语音",
    meta: { width: 90 },
    enableHiding: true,
    cell: ({ row }) => <SampleCell voice={row.original} />,
  }),
  columnHelper.accessor("showcase", {
    header: "演示文案",
    cell: ({ row }) => <DemoTextCell voice={row.original} />,
    enableHiding: true,
    meta: { width: 320 },
  }),
  // accessor 需在 GENERATING/ERROR 时返回非空值，否则 DataTable 会因 getValue() 为空而只显示占位符、不渲染 cell
  columnHelper.accessor(
    (row) =>
      row.status === "GENERATING" || row.status === "ERROR"
        ? row.status
        : (row.externalModelId ?? ""),
    {
      id: "externalModelId",
      header: "外部模型id",
      meta: { width: 160 },
      enableHiding: true,
      cell: ({ row }) => <ExternalModelCell voice={row.original} />,
    }
  ),
  columnHelper.accessor(() => "", {
    id: "otherLanguages",
    header: "其他语言",
    meta: { width: 160 },
    enableHiding: true,
    cell: () => <span className="text-muted-foreground/60">--</span>,
  }),
  columnHelper.accessor((row) => row.characterId ?? "", {
    id: "characterId",
    header: "关联角色",
    meta: { width: 140 },
    enableHiding: true,
    cell: ({ row }) => <RoleCell voice={row.original} />,
  }),
  columnHelper.accessor("published", {
    header: "是否上架",
    meta: { width: 110 },
    enableHiding: true,
    cell: ({ row }) => <PublishedSwitchCell voice={row.original} />,
  }),
  columnHelper.display({
    id: "actions",
    header: "操作",
    meta: { width: 60 },
    cell: ({ row }) => <DataTableRowActions row={row} />,
  }),
] as ColumnDef<VoiceListItem>[];
