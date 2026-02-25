"use client";

import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@repo/ui";
import type { Row } from "@tanstack/react-table";
import { MoreHorizontalIcon } from "lucide-react";

import type { AlbumListItem } from "../types";

type DataTableRowActionsProps = {
  row: Row<AlbumListItem>;
};

export function DataTableRowActions({ row }: DataTableRowActionsProps) {
  const album = row.original;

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
        <DropdownMenuItem
          onClick={() => {
            console.log("album", album.id);
          }}
          variant="destructive"
        >
          删除
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
