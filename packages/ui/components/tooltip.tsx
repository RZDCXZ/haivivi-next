"use client";

import { Arrow, Content, Portal } from "@radix-ui/react-tooltip";
import { cn } from "@repo/ui/lib/utils";
import type { ComponentProps } from "react";

export {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
} from "@repo/ui/components/shadcn/tooltip";

/**
 * TooltipContent - 覆盖 shadcn 默认样式，统一使用 primary color
 *
 * 复制自 shadcn/tooltip.tsx 的 TooltipContent，将 bg-foreground 替换为 bg-primary
 */
function TooltipContent({
  className,
  sideOffset = 0,
  children,
  ...props
}: ComponentProps<typeof Content>) {
  return (
    <Portal>
      <Content
        className={cn(
          "fade-in-0 zoom-in-95 data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-fit origin-(--radix-tooltip-content-transform-origin) animate-in text-balance rounded-md bg-primary px-3 py-1.5 text-primary-foreground text-xs data-[state=closed]:animate-out",
          className
        )}
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        {...props}
      >
        {children}
        <Arrow className="z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px] bg-primary fill-primary" />
      </Content>
    </Portal>
  );
}

export { TooltipContent };
