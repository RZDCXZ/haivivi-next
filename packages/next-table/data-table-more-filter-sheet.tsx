"use client";

import { Button } from "@repo/ui/components/shadcn/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@repo/ui/components/shadcn/sheet";
import { useControl } from "@repo/ui/hooks/use-control";
import type { Table } from "@tanstack/react-table";
import type { ReactNode } from "react";
import { createContext, useCallback, useContext, useMemo } from "react";
import type { z } from "zod";

import { DataTableMoreButton } from "./data-table-more-button";
import { tableFilterToForm } from "./helper";
import { setTableFilters } from "./utils";

/** 供「更多筛选」表单内容获取 table，用于取 faceted 计数等 */
export const MoreFilterTableContext = createContext<Table<unknown> | null>(
  null
);

export function useMoreFilterTableContext<T = unknown>(): Table<T> | null {
  return useContext(MoreFilterTableContext) as Table<T> | null;
}

export type DataTableMoreFilterSheetRenderProps = {
  formValues: Record<string, unknown>;
  handleSubmit: (data: Record<string, unknown>) => void;
  handleReset: () => void;
};

export type DataTableMoreFilterSheetProps<TData = unknown> = {
  table: Table<TData>;
  /** 更多按钮的字段标签映射 */
  fieldMap: Record<string, string>;
  /** 更多按钮排除的列（不展示在 badge） */
  excludes?: string[];
  formId: string;
  /** 抽屉内表单的 schema，与 Form value/onSubmit 一致 */
  filterSchema: z.ZodType;
  /** 渲染表单内容，可通过 useMoreFilterTableContext 取 table；需自行包 Form 并设置 id=formId */
  children: (props: DataTableMoreFilterSheetRenderProps) => ReactNode;
};

/**
 * 通用「更多筛选」：内建 Sheet 壳 + 触发按钮 + 表单状态与提交/重置逻辑，
 * 调用方通过 children 渲染函数接收 formValues/handleSubmit/handleReset 并包一层 Form，无需单独写 sheet 文件。
 */
export function DataTableMoreFilterSheet<TData = unknown>({
  table,
  fieldMap,
  excludes = [],
  formId,
  children,
}: DataTableMoreFilterSheetProps<TData>) {
  const [open, setOpen] = useControl(false, undefined, undefined);

  const columnFilters = table.getState().columnFilters;
  const formValues = useMemo(
    () => tableFilterToForm(columnFilters),
    [columnFilters]
  );

  const handleSubmit = useCallback(
    (data: Record<string, unknown>) => {
      const formObj: Record<string, unknown> = { ...data };
      for (const col of table.getAllLeafColumns()) {
        if (col.getCanFilter() && !(col.id in formObj)) {
          formObj[col.id] = undefined;
        }
      }
      setTableFilters(table, formObj);
      setOpen(false);
    },
    [table, setOpen]
  );

  const handleReset = useCallback(() => {
    table.resetColumnFilters();
    setOpen(false);
  }, [table, setOpen]);

  const trigger = useMemo(
    () => (
      <DataTableMoreButton
        excludes={excludes}
        fieldMap={fieldMap}
        table={table}
      />
    ),
    [table, fieldMap, excludes]
  );

  return (
    <MoreFilterTableContext.Provider value={table as Table<unknown>}>
      <Sheet onOpenChange={setOpen} open={open}>
        <SheetTrigger asChild>{trigger}</SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>筛选</SheetTitle>
            <SheetDescription>选择筛选项目查询结果</SheetDescription>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto pb-2">
            {children({
              formValues,
              handleSubmit,
              handleReset,
            })}
          </div>
          <SheetFooter>
            <Button form={formId} type="submit">
              筛选
            </Button>
            <Button onClick={handleReset} type="button" variant="outline">
              重置
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </MoreFilterTableContext.Provider>
  );
}
