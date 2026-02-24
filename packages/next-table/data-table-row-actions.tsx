"use client";

import { Button } from "@repo/ui/components/shadcn/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@repo/ui/components/shadcn/dropdown-menu";
import { MoreHorizontalIcon } from "lucide-react";

export type RowActionItem =
  | { type: "link"; label: string; href: string }
  | {
      type: "button";
      label: string;
      onClick?: () => void;
      variant?: "default" | "destructive";
    };

export type DataTableRowActionsProps = {
  /** 菜单项配置：链接或按钮 */
  actions: RowActionItem[];
};

/**
 * 表格行操作：三点按钮 + 「更多操作」标题与分隔线，菜单项由 actions 配置传入。
 */
export function DataTableRowActions({ actions }: DataTableRowActionsProps) {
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
        {actions.map((action) =>
          action.type === "link" ? (
            <DropdownMenuItem
              asChild
              key={`link-${action.href}-${action.label}`}
            >
              <a href={action.href}>{action.label}</a>
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem
              key={`btn-${action.label}`}
              onClick={action.onClick}
              variant={action.variant}
            >
              {action.label}
            </DropdownMenuItem>
          )
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
