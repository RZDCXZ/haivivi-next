"use client";

import type { Tag } from "@repo/services/haivivi";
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

import { deleteTagAction, getTagCharactersAction } from "../actions";

type DataTableRowActionsProps = {
  row: Row<Tag>;
};

export function DataTableRowActions({ row }: DataTableRowActionsProps) {
  const tag = row.original;

  const handleDelete = async () => {
    const result = await getTagCharactersAction(tag.id);
    const characters = result.success ? result.data : [];

    let description = `确定要删除标签「${tag.name}」吗？此操作无法撤销。`;
    if (characters.length > 0) {
      description = `标签「${tag.name}」当前与 ${characters.length} 个角色关联，删除后将一并解除关联，此操作无法撤销。`;
    }

    const confirmed = await confirm({
      title: "确认删除",
      description,
      confirmText: "删 除",
      cancelText: "取 消",
      variant: "destructive",
    });

    if (confirmed) {
      const deleteResult = await deleteTagAction(tag.id);
      if (deleteResult.success) {
        toast.success("删除成功");
      } else {
        toast.error(deleteResult.error.message);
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
        <DropdownMenuItem>添加其他语言</DropdownMenuItem>
        <DropdownMenuItem onClick={handleDelete} variant="destructive">
          删除
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
