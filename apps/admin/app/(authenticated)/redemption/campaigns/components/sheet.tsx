"use client";

import { Form, FormControl } from "@36node/next-form";
import type { Campaign } from "@repo/services/haivivi";
import {
  Button,
  formToTableFilter,
  Input,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  setTableFilters,
  tableFilterToForm,
  useControl,
} from "@repo/ui";
import type { Table } from "@tanstack/react-table";
import type { ReactNode } from "react";
import { useMemo } from "react";
import { z } from "zod";

import { GtmTagSelect, TypeSelect } from "@/features/campaign";

const filterSchema = z.object({
  q: z.string().optional(),
  type: z.union([z.string(), z.array(z.string())]).optional(),
  gtmTag: z.union([z.string(), z.array(z.string())]).optional(),
});

type MoreFilterSheetProps = {
  table: Table<Campaign>;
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

  const handleFilterSubmit = (data: z.infer<typeof filterSchema>) => {
    const formFilters = formToTableFilter(table, data);
    const formObj = Object.fromEntries(formFilters.map((f) => [f.id, f.value]));

    formObj.q = data.q || undefined;

    for (const col of table.getAllLeafColumns()) {
      if (col.getCanFilter() && !(col.id in formObj)) {
        formObj[col.id] = undefined;
      }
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
            id="campaigns-filter"
            onSubmit={handleFilterSubmit}
            schema={filterSchema}
            value={formValues}
          >
            <FormControl label="名称" name="q">
              <Input clearable placeholder="请输入名称" />
            </FormControl>
            <FormControl label="类型" name="type">
              <TypeSelect multiple />
            </FormControl>
            <FormControl label="GTM" name="gtmTag">
              <GtmTagSelect multiple />
            </FormControl>
          </Form>
        </div>
        <SheetFooter>
          <Button form="campaigns-filter" type="submit">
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
