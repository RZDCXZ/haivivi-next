"use client";

import { Form, FormControl } from "@36node/next-form";
import { setTableFilters, tableFilterToForm } from "@repo/next-table";
import type { User } from "@repo/services/auth";
import {
  Button,
  Input,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  useControl,
} from "@repo/ui";
import type { Table } from "@tanstack/react-table";
import type { ReactNode } from "react";
import { useMemo } from "react";

import { ActiveSelect, RoleSelect } from "@/features/sys-account";

type MoreFilterSheetProps = {
  table: Table<User>;
  children?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function MoreFilterSheet({
  table,
  children,
  open: controlledOpen,
  onOpenChange,
}: MoreFilterSheetProps) {
  const [open, setOpen] = useControl(false, controlledOpen, onOpenChange);

  const columnFilters = table.getState().columnFilters;
  const globalFilter = table.getState().globalFilter as string | undefined;

  const formValues = useMemo(
    () => ({ ...tableFilterToForm(columnFilters), q: globalFilter }),
    [columnFilters, globalFilter]
  );

  const handleFilterSubmit = (data: Record<string, unknown>) => {
    const formObj = formToFilter(data);
    setTableFilters(table, formObj);

    const q = (data.q as string) || undefined;
    table.setGlobalFilter(q);

    setOpen(false);
  };

  const handleFilterReset = () => {
    table.resetColumnFilters();
    table.setGlobalFilter(undefined);
    setOpen(false);
  };

  return (
    <Sheet onOpenChange={setOpen} open={open}>
      {children && <SheetTrigger asChild>{children}</SheetTrigger>}
      <SheetContent>
        <SheetHeader>
          <SheetTitle>筛选</SheetTitle>
          <SheetDescription>选择筛选项目查询结果</SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto pb-2">
          <Form
            className="px-4"
            id="sys-accounts-filter"
            onSubmit={handleFilterSubmit}
            value={formValues}
          >
            <FormControl label="账号或手机号" name="q">
              <Input clearable placeholder="请输入账号或手机号" />
            </FormControl>
            <FormControl label="角色" name="roles">
              <RoleSelect />
            </FormControl>
            <FormControl label="是否启用" name="active">
              <ActiveSelect />
            </FormControl>
          </Form>
        </div>
        <SheetFooter>
          <Button form="sys-accounts-filter" type="submit">
            筛 选
          </Button>
          <Button onClick={handleFilterReset} type="button" variant="outline">
            重 置
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

function formToFilter(data: Record<string, unknown>) {
  const result: Record<string, unknown> = {};
  const { q: _q, ...rest } = data;
  for (const [key, value] of Object.entries(rest)) {
    result[key] = value === "" ? undefined : value;
  }
  return result;
}
