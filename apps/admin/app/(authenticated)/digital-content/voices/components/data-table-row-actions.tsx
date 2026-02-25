"use client";

import {
  Button,
  confirm,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@repo/ui";
import type { Row } from "@tanstack/react-table";
import { MoreHorizontalIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { deleteVoiceAction, moveVoiceAction } from "../actions";
import type { VoiceListItem } from "../types";

type DataTableRowActionsProps = {
  row: Row<VoiceListItem>;
};

export function DataTableRowActions({ row }: DataTableRowActionsProps) {
  const router = useRouter();
  const voice = row.original;

  const handleDelete = async () => {
    const confirmed = await confirm({
      title: "确认删除",
      description: "确定要删除此声音吗？此操作无法撤销。",
      confirmText: "删除",
      cancelText: "取消",
      variant: "destructive",
    });
    if (!confirmed) {
      return;
    }

    const result = await deleteVoiceAction(voice.id);
    if (result.success) {
      toast.success("删除成功");
      router.refresh();
    } else {
      toast.error(result.error || "删除失败");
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
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuLabel>更多操作</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => toast.message("暂未实现")}>
          编辑
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>移动</DropdownMenuSubTrigger>
          <DropdownMenuSubContent className="w-40">
            <DropdownMenuItem
              onClick={async () => {
                const res = await moveVoiceAction(voice.id, "top");
                if (res.success) {
                  toast.success("已顶置");
                  router.refresh();
                } else {
                  toast.error(res.error || "移动失败");
                }
              }}
            >
              顶置
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={async () => {
                const res = await moveVoiceAction(voice.id, "up");
                if (res.success) {
                  toast.success("已向前移动");
                  router.refresh();
                } else {
                  toast.error(res.error || "移动失败");
                }
              }}
            >
              向前一位
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={async () => {
                const res = await moveVoiceAction(voice.id, "down");
                if (res.success) {
                  toast.success("已向后移动");
                  router.refresh();
                } else {
                  toast.error(res.error || "移动失败");
                }
              }}
            >
              向后一位
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={async () => {
                const res = await moveVoiceAction(voice.id, "bottom");
                if (res.success) {
                  toast.success("已置底");
                  router.refresh();
                } else {
                  toast.error(res.error || "移动失败");
                }
              }}
            >
              置底
            </DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem onClick={handleDelete} variant="destructive">
          删除
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
