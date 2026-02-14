"use client";

import type { Table } from "@tanstack/react-table";
import { useCallback, useState } from "react";

import { tableQueryToSearch } from "./helper";
import type { DataTableHeader } from "./types";
import { getTableHeader } from "./utils";

export type UseDataTableExportOptions<TData> = {
  /** 表格实例 */
  table: Table<TData>;
  /** 导出 API 路径 */
  apiEndpoint: string;
  /** 自定义总行数（可选），覆盖 table.getRowCount() */
  totalRows?: number;
  /** 额外的默认查询条件 */
  defaultQuery?: Record<string, unknown>;
};

export type UseDataTableExportReturn = {
  /** 对话框打开状态 */
  open: boolean;
  /** 对话框状态变化回调 */
  onOpenChange: (open: boolean) => void;
  /** 是否正在导出 */
  loading: boolean;
  /** 导出进度 0-100 */
  progress: number;
  /** 错误信息 */
  error: string | null;
  /** 总行数 */
  totalRows: number;
  /** 执行导出 */
  handleExport: (filename: string) => Promise<void>;
};

/**
 * 服务端导出 Hook
 *
 * 简化版：不使用 StreamSaver，直接 fetch → blob → <a> 下载
 *
 * @example
 * ```typescript
 * const exporter = useDataTableExport({
 *   table,
 *   apiEndpoint: '/redemption/promotions/export',
 * });
 *
 * <DataTableExporter {...exporter} filename="促销列表" />
 * ```
 */
export function useDataTableExport<TData>(
  options: UseDataTableExportOptions<TData>
): UseDataTableExportReturn {
  const {
    table,
    apiEndpoint,
    defaultQuery,
    totalRows: customTotalRows,
  } = options;

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  // 计算总行数
  const totalRows =
    customTotalRows ??
    (table.options.manualPagination
      ? table.getRowCount()
      : table.getFilteredRowModel().rows.length);

  const handleExport = useCallback(
    async (filename: string) => {
      try {
        setLoading(true);
        setError(null);
        setProgress(10);

        // 提取可见列表头
        const headers: DataTableHeader[][] = getTableHeader(table);

        // 提取当前筛选条件
        const tableState = table.getState();
        const query = tableQueryToSearch({
          sorting: tableState.sorting,
          columnFilters: tableState.columnFilters,
        });

        setProgress(30);

        // POST 到导出 API
        const response = await fetch(apiEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            header: headers,
            query: { ...defaultQuery, ...query },
          }),
        });

        if (!response.ok) {
          throw new Error(`导出失败: ${response.statusText}`);
        }

        setProgress(90);

        // 获取 blob 并触发下载
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${filename}.xlsx`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        setProgress(100);
      } catch (err) {
        setError(err instanceof Error ? err.message : "导出失败");
      } finally {
        setLoading(false);
      }
    },
    [table, apiEndpoint, defaultQuery]
  );

  const handleOpenChange = useCallback(
    (newOpen: boolean) => {
      if (!(newOpen || loading)) {
        setProgress(0);
        setError(null);
      }
      setOpen(newOpen);
    },
    [loading]
  );

  return {
    open,
    onOpenChange: handleOpenChange,
    loading,
    progress,
    error,
    totalRows,
    handleExport,
  };
}
