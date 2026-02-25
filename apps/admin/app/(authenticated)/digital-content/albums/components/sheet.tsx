"use client";

import { Form, FormControl } from "@36node/next-form";
import {
  formToTableFilter,
  setTableFilters,
  tableFilterToForm,
} from "@repo/next-table";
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
import { z } from "zod";

import { CharacterSelect } from "@/features/character";
import { PublishedSelect } from "@/features/common";
import type { AlbumListItem } from "../types";

const filterSchema = z.object({
  q: z.string().optional(),
  characters: z.union([z.string(), z.array(z.string())]).optional(),
  isPublished: z.boolean().nullish(),
});

type MoreFilterSheetProps = {
  table: Table<AlbumListItem>;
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

  // 从 columnFilters 构建表单值
  const columnFilters = table.getState().columnFilters;
  const formValues = useMemo(
    () => tableFilterToForm(columnFilters),
    [columnFilters]
  );

  const handleFilterSubmit = (data: z.infer<typeof filterSchema>) => {
    const formObj = formToTableFilter(table, data);

    // q 不是表格列，formToTableFilter 不会处理，需手动加入
    formObj.q = data.q || undefined;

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
            id="albums-filter"
            onSubmit={handleFilterSubmit}
            schema={filterSchema}
            value={formValues}
          >
            <FormControl label="名称" name="q">
              <Input clearable placeholder="请输入名称" />
            </FormControl>
            <FormControl label="角色" name="characters">
              <CharacterSelect multiple searchable={true} />
            </FormControl>
            <FormControl label="是否上架" name="isPublished">
              <PublishedSelect />
            </FormControl>
          </Form>
        </div>
        <SheetFooter>
          <Button form="albums-filter" type="submit">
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
