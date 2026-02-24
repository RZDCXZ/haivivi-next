"use client";

import { Form, FormControl } from "@36node/next-form";
import {
  formToTableFilter,
  setTableFilters,
  tableFilterToForm,
} from "@repo/next-table";
import type { Notification } from "@repo/services/haivivi";
import {
  Button,
  DateRangePicker,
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
import dayjs from "dayjs";
import type { ReactNode } from "react";
import { useMemo } from "react";

import { NotiStatusSelect } from "@/features/notification";

type MoreFilterSheetProps = {
  table: Table<Notification>;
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
  const formValues = useMemo(
    () => tableFilterToForm(columnFilters),
    [columnFilters]
  );

  const handleFilterSubmit = (data: Record<string, unknown>) => {
    const formObj = formToTableFilter(table, data);

    // 额外的字段
    formObj.q = (data.q as string) || undefined;

    const sentAt = data.sentAt as [Date, Date] | undefined;
    if (sentAt) {
      const [start, end] = sentAt;
      formObj.sentAt = [
        dayjs(start).startOf("day").toISOString(),
        dayjs(end).endOf("day").toISOString(),
      ];
    }

    setTableFilters(table, formObj);
    setOpen(false);
  };

  const handleFilterReset = () => {
    table.resetColumnFilters();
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
            id="notifications-filter"
            onSubmit={handleFilterSubmit}
            value={formValues}
          >
            <FormControl label="标题或标签" name="q">
              <Input clearable placeholder="请输入标题或标签" />
            </FormControl>
            <FormControl label="状态" name="status">
              <NotiStatusSelect />
            </FormControl>
            <FormControl label="发送时间" name="sentAt">
              <DateRangePicker placeholder="请选择发送时间" />
            </FormControl>
          </Form>
        </div>
        <SheetFooter>
          <Button form="notifications-filter" type="submit">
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
