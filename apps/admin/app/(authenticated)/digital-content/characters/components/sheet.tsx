"use client";

import { Form, FormControl } from "@36node/next-form";
import {
  formToTableFilter,
  setTableFilters,
  tableFilterToForm,
} from "@repo/next-table";
import type { CharacterListItem } from "@repo/services/haivivi";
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

import { AlbumSelect } from "@/features/album";
import { CharacterTypeSelect } from "@/features/character";
import { ChatTopicSelect } from "@/features/chat-topic";
import { PublishedSelect } from "@/features/common";
import { PodcastSelect } from "@/features/podcast";

const filterSchema = z.object({
  q: z.string().optional(),
  isPublished: z.boolean().nullish(),
  type: z.union([z.string(), z.array(z.string())]).nullish(),
  chatTopicIds: z.union([z.string(), z.array(z.string())]).nullish(),
  albumIds: z.union([z.string(), z.array(z.string())]).nullish(),
  podcastIds: z.union([z.string(), z.array(z.string())]).nullish(),
});

type MoreFilterSheetProps = {
  table: Table<CharacterListItem>;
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
    const formObj = formToTableFilter(table, data);
    // 以下字段不是表格列 ID，formToTableFilter 不会处理，需手动加入
    formObj.q = data.q || undefined;
    formObj.chatTopicIds = data.chatTopicIds ?? undefined;
    formObj.albumIds = data.albumIds ?? undefined;
    formObj.podcastIds = data.podcastIds ?? undefined;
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
            id="characters-filter"
            onSubmit={handleFilterSubmit}
            schema={filterSchema}
            value={formValues}
          >
            <FormControl label="名称或标签" name="q">
              <Input clearable placeholder="请输入名称或标签" />
            </FormControl>
            <FormControl label="是否上架" name="isPublished">
              <PublishedSelect />
            </FormControl>
            <FormControl label="类型" name="type">
              <CharacterTypeSelect />
            </FormControl>
            <FormControl label="聊天主题" name="chatTopicIds">
              <ChatTopicSelect multiple />
            </FormControl>
            <FormControl label="专辑" name="albumIds">
              <AlbumSelect multiple />
            </FormControl>
            <FormControl label="播客" name="podcastIds">
              <PodcastSelect multiple />
            </FormControl>
          </Form>
        </div>
        <SheetFooter>
          <Button form="characters-filter" type="submit">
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
