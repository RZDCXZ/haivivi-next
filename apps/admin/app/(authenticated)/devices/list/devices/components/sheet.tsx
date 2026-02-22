"use client";

import { Form, FormControl } from "@36node/next-form";
import { ymd } from "@repo/lib/lang";
import type { Device } from "@repo/services/haivivi";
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
import { DateRangePicker } from "@repo/ui/components/date-range-picker";
import type { Table } from "@tanstack/react-table";
import type { ReactNode } from "react";
import { useMemo } from "react";
import { z } from "zod";

import { CitySelect } from "@/features/city";
import {
  MfrSelect,
  SaleStateSelect,
  SellerSelect,
  StateSelect,
  StockStateSelect,
} from "@/features/device";

const multiStringSchema = z
  .union([z.string(), z.array(z.string())])
  .transform((value) => (Array.isArray(value) ? value : [value]))
  .optional();

const activeAtSchema = z.array(z.string()).length(2).optional();

const filterSchema = z.object({
  q: z.string().optional(),
  sku: z.string().optional(),
  imei: z.string().optional(),
  state: multiStringSchema,
  activateCity: multiStringSchema,
  activeAt: activeAtSchema,
  mfr: multiStringSchema,
  seller: multiStringSchema,
  stockState: multiStringSchema,
  saleState: multiStringSchema,
});

type MoreFilterSheetProps = {
  table: Table<Device>;
  children?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

type ActiveAtRangeInputProps = {
  value?: [string, string];
  onChange?: (value: [string, string] | undefined) => void;
};

function toPickerRange(
  value: [string, string] | undefined
): [Date, Date] | undefined {
  if (!value) {
    return;
  }

  const [start, end] = value;
  const startDate = new Date(start);
  const endDate = new Date(end);

  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
    return;
  }

  return [startDate, endDate];
}

function toFilterRange(
  value: [Date, Date] | undefined
): [string, string] | undefined {
  if (!value) {
    return;
  }

  const [startDate, endDate] = value;
  const start = ymd(startDate);
  const end = ymd(endDate);
  if (!(start && end)) {
    return;
  }

  return [start, end];
}

function ActiveAtRangeInput({ value, onChange }: ActiveAtRangeInputProps) {
  const pickerRange = toPickerRange(value);

  return (
    <DateRangePicker
      onChange={(nextRange) => onChange?.(toFilterRange(nextRange))}
      placeholder="请选择激活时间范围"
      value={pickerRange}
    />
  );
}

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
            id="devices-filter"
            onSubmit={handleFilterSubmit}
            schema={filterSchema}
            value={formValues}
          >
            <FormControl label="SN或订单号" name="q">
              <Input clearable placeholder="请输入SN或订单号" />
            </FormControl>
            <FormControl label="SKU" name="sku">
              <Input clearable placeholder="请输入SKU" />
            </FormControl>
            <FormControl label="状态" name="state">
              <StateSelect multiple />
            </FormControl>
            <FormControl label="制造商" name="mfr">
              <MfrSelect multiple />
            </FormControl>
            <FormControl label="销售渠道" name="seller">
              <SellerSelect multiple />
            </FormControl>
            <FormControl label="激活城市" name="activateCity">
              <CitySelect multiple />
            </FormControl>
            <FormControl label="激活时间" name="activeAt">
              <ActiveAtRangeInput />
            </FormControl>
            <FormControl label="库存状态" name="stockState">
              <StockStateSelect multiple />
            </FormControl>
            <FormControl label="IMEI" name="imei">
              <Input clearable placeholder="请输入IMEI" />
            </FormControl>
            <FormControl label="销售状态" name="saleState">
              <SaleStateSelect multiple />
            </FormControl>
          </Form>
        </div>
        <SheetFooter>
          <Button form="devices-filter" type="submit">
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
