"use client";

import { Form, FormControl } from "@36node/next-form";
import {
  formToTableFilter,
  setTableFilters,
  tableFilterToForm,
} from "@repo/next-table";
import type { DeviceGiftCard } from "@repo/services/haivivi";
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
import { z } from "zod";

import { CampaignSelect } from "@/features/campaign";
import { MfrSelect, SellerSelect } from "@/features/device";

const multiStringSchema = z
  .union([z.string(), z.array(z.string())])
  .transform((value) => (Array.isArray(value) ? value : [value]))
  .optional();

const dateRangeSchema = z.tuple([z.date(), z.date()]).optional();

const filterSchema = z.object({
  q: z.string().optional(),
  campaignId: multiStringSchema,
  remark: z.string().optional(),
  sn: z.string().optional(),
  seller: multiStringSchema,
  mfr: multiStringSchema,
  expireAt: dateRangeSchema,
  createdAt: dateRangeSchema,
});

type MoreFilterSheetProps = {
  table: Table<DeviceGiftCard>;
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
    const formObj = formToTableFilter(table, data as Record<string, unknown>);
    formObj.q = data.q || undefined;

    const expireAt = data.expireAt;
    if (expireAt) {
      const [start, end] = expireAt;
      formObj.expireAt = [
        dayjs(start).startOf("day").toISOString(),
        dayjs(end).endOf("day").toISOString(),
      ];
    }

    const createdAt = data.createdAt;
    if (createdAt) {
      const [start, end] = createdAt;
      formObj.createdAt = [
        dayjs(start).startOf("day").toISOString(),
        dayjs(end).endOf("day").toISOString(),
      ];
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
      {children && <SheetTrigger asChild>{children}</SheetTrigger>}
      <SheetContent>
        <SheetHeader>
          <SheetTitle>全部筛选条件</SheetTitle>
          <SheetDescription>选择筛选项目查询结果</SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto pb-2">
          <Form
            className="px-4"
            id="device-gift-cards-filter"
            onSubmit={handleFilterSubmit}
            schema={filterSchema}
            value={formValues}
          >
            <FormControl label="code或生产批次" name="q">
              <Input clearable placeholder="请输入code或生产批次" />
            </FormControl>
            <FormControl label="促销" name="campaignId">
              <CampaignSelect multiple />
            </FormControl>
            <FormControl label="备注" name="remark">
              <Input clearable placeholder="请输入备注" />
            </FormControl>
            <FormControl label="兑换截止日期" name="expireAt">
              <DateRangePicker placeholder="请选择兑换截止日期" />
            </FormControl>
            <FormControl label="兑换设备SN" name="sn">
              <Input clearable placeholder="请输入设备SN" />
            </FormControl>
            <FormControl label="销售渠道" name="seller">
              <SellerSelect multiple />
            </FormControl>
            <FormControl label="制造商" name="mfr">
              <MfrSelect multiple />
            </FormControl>
            <FormControl label="创建时间" name="createdAt">
              <DateRangePicker placeholder="请选择创建时间" />
            </FormControl>
          </Form>
        </div>
        <SheetFooter>
          <Button form="device-gift-cards-filter" type="submit">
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
