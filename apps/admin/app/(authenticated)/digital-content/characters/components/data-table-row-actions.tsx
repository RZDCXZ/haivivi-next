"use client";

import type { CharacterListItem } from "@repo/services/haivivi";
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
import Link from "next/link";
import { toast } from "sonner";

import { sitemap } from "@/sitemap";
import { deleteCharacterAction } from "../actions";

type DataTableRowActionsProps = {
  row: Row<CharacterListItem>;
};

export function DataTableRowActions({ row }: DataTableRowActionsProps) {
  const character = row.original;

  const handleDelete = async () => {
    const confirmed = await confirm({
      title: "确认删除",
      description: "确定要删除此角色吗？此操作无法撤销。",
      confirmText: "删除",
      cancelText: "取消",
      variant: "destructive",
    });

    if (!confirmed) {
      return;
    }

    const result = await deleteCharacterAction(character.id);
    if (result.success) {
      toast.success("删除成功");
    } else {
      toast.error(result.error.message);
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
        <DropdownMenuItem asChild>
          <Link href={sitemap.digitalContent.characterInfo(character.id)}>
            编辑
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem disabled>添加其他语言</DropdownMenuItem>
        <DropdownMenuItem disabled>移动</DropdownMenuItem>
        <DropdownMenuItem onClick={handleDelete} variant="destructive">
          删除
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
