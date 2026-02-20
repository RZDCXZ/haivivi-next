"use client";

import { Form, FormControl } from "@36node/next-form";
import {
  Button,
  formToTableFilter,
  Input,
  Select,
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

import type { AudioTrackRow } from "./data-table-columns";

const filterSchema = z.object({
  q: z.string().optional(),
  tags: z.union([z.string(), z.array(z.string())]).optional(),
  isPublished: z.string().optional(),
});

type MoreFilterSheetProps = {
  table: Table<AudioTrackRow>;
  allTags: string[];
  children?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function MoreFilterSheet({
  table,
  allTags,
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

  const tagOptions = useMemo(
    () => allTags.map((tag) => ({ key: tag, label: tag, value: tag })),
    [allTags]
  );

  const isPublishedSelectOptions = useMemo(
    () => [
      { key: "true", label: "已上架", value: "true" },
      { key: "false", label: "已下架", value: "false" },
    ],
    []
  );

  const handleFilterSubmit = (data: z.infer<typeof filterSchema>) => {
    const formFilters = formToTableFilter(table, data);
    const formObj = Object.fromEntries(formFilters.map((f) => [f.id, f.value]));
    formObj.q = data.q || undefined;
    if (data.isPublished !== undefined && data.isPublished !== "") {
      formObj.isPublished = data.isPublished === "true";
    }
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
      {children && (
        <SheetTrigger asChild className="2xl:hidden">
          {children}
        </SheetTrigger>
      )}
      <SheetContent>
        <SheetHeader>
          <SheetTitle>筛选</SheetTitle>
          <SheetDescription>选择筛选项目查询结果</SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto pb-2">
          <Form
            className="px-4"
            id="audio-tracks-filter"
            onSubmit={handleFilterSubmit}
            schema={filterSchema}
            value={formValues}
          >
            <FormControl label="名称" name="q">
              <Input clearable placeholder="请输入曲名或作者" />
            </FormControl>
            <FormControl label="标签" name="tags">
              <Select multiple options={tagOptions} placeholder="请选择标签" />
            </FormControl>
            <FormControl label="是否上架" name="isPublished">
              <Select
                options={isPublishedSelectOptions}
                placeholder="请选择状态"
              />
            </FormControl>
          </Form>
        </div>
        <SheetFooter>
          <Button form="audio-tracks-filter" type="submit">
            筛选
          </Button>
          <Button onClick={handleFilterReset} type="button" variant="outline">
            重置
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
