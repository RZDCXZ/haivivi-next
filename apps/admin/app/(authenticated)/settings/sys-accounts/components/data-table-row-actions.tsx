"use client";

import type { User } from "@repo/services/auth";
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

import { deleteUserAction, resetPasswordAction } from "../actions";

type DataTableRowActionsProps = {
  row: Row<User>;
};

export function DataTableRowActions({ row }: DataTableRowActionsProps) {
  const user = row.original;

  const handleResetPassword = async () => {
    const confirmed = await confirm({
      title: "重置密码",
      description: `确定要重置账户「${user.name}」的密码吗？密码将被重置为默认密码。`,
      confirmText: "重 置",
      cancelText: "取 消",
    });

    if (confirmed) {
      const result = await resetPasswordAction(user.id);
      if (result.success) {
        toast.success("密码重置成功");
      } else {
        toast.error(result.error.message);
      }
    }
  };

  const handleDelete = async () => {
    const confirmed = await confirm({
      title: "确认删除",
      description: `确定要删除账户「${user.name}」吗？此操作无法撤销。`,
      confirmText: "删 除",
      cancelText: "取 消",
      variant: "destructive",
    });

    if (confirmed) {
      const result = await deleteUserAction(user.id);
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
        <DropdownMenuItem onClick={handleResetPassword}>
          重置密码
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleDelete} variant="destructive">
          删除
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
