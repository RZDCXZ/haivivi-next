"use client";

import { Button } from "@repo/ui/components/shadcn/button";
import { cn } from "@repo/ui/lib/utils";
import type { Table } from "@tanstack/react-table";
import { RotateCwIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useTransition } from "react";

type DataTableRefreshProps<TData = unknown> = {
  className?: string;
  /** table 实例，刷新时自动通过 meta.setPending 设置表格 pending 状态 */
  table: Table<TData>;
};

/**
 * 通用数据表格刷新按钮
 *
 * 使用 router.refresh() 重新获取服务端数据，
 * 自动保留当前 URL 上的所有筛选、搜索、分页参数。
 * 传入 table 时，会在刷新期间将表格置为 pending 状态（模糊遮罩）。
 */
export function DataTableRefresh<TData = unknown>({
  className,
  table,
}: DataTableRefreshProps<TData>) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const isRefreshingRef = useRef(false);

  const handleRefresh = () => {
    // 同步锁：防止在 React 重渲染前的时间窗口内触发多次 refresh
    if (isRefreshingRef.current) {
      return;
    }
    isRefreshingRef.current = true;

    // 立即将 table 置为 pending 状态，显示遮罩
    table.options.meta?.setPending?.(true);

    startTransition(() => {
      router.refresh();
      isRefreshingRef.current = false;
      table.options.meta?.setPending?.(false);
    });
  };

  return (
    <Button
      className={className ?? "h-8 w-8"}
      disabled={isPending}
      onClick={handleRefresh}
      size="icon"
      title="刷新"
      variant="ghost"
    >
      <RotateCwIcon
        className={cn(
          "size-4 text-foreground/80 hover:text-foreground",
          isPending && "animate-spin"
        )}
        strokeWidth={1.5}
      />
    </Button>
  );
}
