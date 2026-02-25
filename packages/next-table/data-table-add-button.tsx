"use client";

import { cn } from "@repo/ui";
import { Button } from "@repo/ui/components/shadcn/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@repo/ui/components/shadcn/tooltip";
import { PlusIcon } from "lucide-react";

type DataTableAddButtonProps = {
  className?: string;
  label?: string;
  onClick?: () => void;
};

/** 通用数据表格新增按钮 */
export function DataTableAddButton({
  className,
  label = "新增",
  onClick,
}: DataTableAddButtonProps) {
  return (
    <Tooltip delayDuration={1500}>
      <TooltipTrigger asChild>
        <Button
          aria-label={label}
          className={cn("size-7", className)}
          onClick={onClick}
          size="icon"
          variant="ghost"
        >
          <PlusIcon
            className="size-4 text-foreground/80 hover:text-foreground"
            strokeWidth={1.5}
          />
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}
