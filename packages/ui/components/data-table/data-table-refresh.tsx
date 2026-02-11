"use client";

import { Button } from "@repo/ui/components/shadcn/button";
import { cn } from "@repo/ui/lib/utils";
import type { Table } from "@tanstack/react-table";
import { RotateCwIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useTransition } from "react";
import { toast } from "sonner";

type DataTableRefreshProps<TData = unknown> = {
  className?: string;
  /** table 实例，用于读取/设置表格 pending 状态 */
  table: Table<TData>;
};

/**
 * 通用数据表格刷新按钮
 *
 * 使用 router.refresh() 重新获取服务端数据，
 * 自动保留当前 URL 上的所有筛选、搜索、分页参数。
 *
 * - tablePending: 表格整体 pending 状态（来自 table.meta），为 true 时禁用按钮
 * - refreshing: 本次刷新的 transition 状态（来自 useTransition），为 true 时展示旋转动画
 */
export function DataTableRefresh<TData = unknown>({
  className,
  table,
}: DataTableRefreshProps<TData>) {
  const router = useRouter();
  const [refreshing, startTransition] = useTransition();

  // 表格整体 pending 状态：包含外部 pending 和内部 metaPending
  const tablePending = table.options.meta?.pending ?? false;

  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(null);

  const handleRefresh = () => {
    table.options.meta?.setPending?.(true);

    // 超时兜底：15s 后自动恢复状态，允许用户重试
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      table.options.meta?.setPending?.(false);
      toast.error("刷新超时，请检查网络后重试");
    }, 15_000);

    startTransition(() => {
      router.refresh();
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      table.options.meta?.setPending?.(false);
    });
  };

  return (
    <Button
      className={className ?? "h-8 w-8"}
      disabled={tablePending}
      onClick={handleRefresh}
      size="icon"
      title="刷新"
      variant="ghost"
    >
      <RotateCwIcon
        className={cn(
          "size-4 text-foreground/80 hover:text-foreground",
          refreshing && "animate-spin"
        )}
        strokeWidth={1.5}
      />
    </Button>
  );
}
