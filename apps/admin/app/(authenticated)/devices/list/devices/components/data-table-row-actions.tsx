"use client";

import type { Device } from "@repo/services/haivivi";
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

import { deleteDeviceAction } from "../actions";

type DataTableRowActionsProps = {
  row: Row<Device>;
};

function isActivatedDevice(device: Device): boolean {
  return Boolean(device.activeAt || device.activateIp || device.activateCity);
}

export function DataTableRowActions({ row }: DataTableRowActionsProps) {
  const device = row.original;

  const handleDelete = async () => {
    const confirmed = await confirm({
      title: "确认删除",
      description: `确定要删除此设备(SN: ${device.sn})吗？此操作无法撤销。`,
      confirmText: "删除",
      cancelText: "取消",
      variant: "destructive",
    });

    if (!confirmed) {
      return;
    }

    if (isActivatedDevice(device)) {
      toast.error("无法删除已激活设备");
      return;
    }

    const result = await deleteDeviceAction(device.id);
    if (result.success) {
      toast.success("删除成功");
      return;
    }

    toast.error(result.error.message);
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
        <DropdownMenuItem onClick={handleDelete} variant="destructive">
          删除
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
