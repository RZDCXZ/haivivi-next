"use client";

import {
  Button,
  confirm,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@repo/ui";
import type { Row } from "@tanstack/react-table";
import { MoreHorizontalIcon } from "lucide-react";
import { toast } from "sonner";

import { deleteAudioTrackAction } from "../actions";
import type { AudioTrackRow } from "./data-table-columns";

type DataTableRowActionsProps = {
  row: Row<AudioTrackRow>;
};

export function DataTableRowActions({ row }: DataTableRowActionsProps) {
  const track = row.original;

  const handleDelete = async () => {
    const confirmed = await confirm({
      title: "确认删除",
      description: "确定要删除此曲目吗？此操作无法撤销。",
      confirmText: "删除",
      cancelText: "取消",
      variant: "destructive",
    });

    if (confirmed) {
      const result = await deleteAudioTrackAction(track.id);
      if (result.success) {
        toast.success("删除成功");
      } else {
        toast.error(result.error.message);
      }
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          className="h-8 w-8 data-[state=open]:bg-muted"
          size="icon"
          variant="ghost"
        >
          <MoreHorizontalIcon className="size-4" />
          <span className="sr-only">打开菜单</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuLabel>更多操作</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>编辑</DropdownMenuItem>
        <DropdownMenuItem onClick={handleDelete} variant="destructive">
          删除
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
