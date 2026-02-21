import { ymd } from "@repo/lib/lang";
import { calendarLocaleZhCN as zhCN } from "@repo/ui";
import { FilterButton } from "@repo/ui/components/filter/filter-button";
import { Button } from "@repo/ui/components/shadcn/button";
import { Calendar } from "@repo/ui/components/shadcn/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@repo/ui/components/shadcn/popover";
import { cn } from "@repo/ui/lib/utils";
import type { Column } from "@tanstack/react-table";
import dayjs from "dayjs";
import React from "react";

type DateTableFilterProps<TData, TValue> = {
  column?: Column<TData, TValue>;
  title?: string;
  value?: Date;
  onChange: (value: Date | undefined) => void;
  captionLayout?:
    | "dropdown"
    | "dropdown-years"
    | "label"
    | "dropdown-months"
    | undefined;
};

export function DateTableFilter<TData, TValue>({
  column,
  title = "日期",
  value,
  onChange,
  captionLayout = "dropdown-years",
}: DateTableFilterProps<TData, TValue>) {
  const [open, setOpen] = React.useState(false);
  const innerDate = value ?? (column?.getFilterValue() as Date | undefined);
  const label = innerDate ? [ymd(innerDate)] : undefined;

  const handleDateChange = (date: Date | undefined) => {
    column?.setFilterValue(date);
    onChange?.(date);
    setOpen(false);
  };

  return (
    <Popover onOpenChange={setOpen} open={open}>
      <PopoverTrigger asChild>
        <FilterButton selectedLabels={label} title={title} />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-0">
        <Calendar
          captionLayout={captionLayout}
          locale={zhCN}
          mode="single"
          onSelect={handleDateChange}
          selected={innerDate}
        />
      </PopoverContent>
    </Popover>
  );
}

type DateRangeTableFilterProps<TData, TValue> = {
  column?: Column<TData, TValue>;
  title?: string;
  value?: [Date, Date];
  onChange?: (value: [Date, Date] | undefined) => void;
  captionLayout?:
    | "dropdown"
    | "dropdown-years"
    | "label"
    | "dropdown-months"
    | undefined;
  clearable?: boolean;
};

export function DateRangeTableFilter<TData, TValue>({
  column,
  title = "日期范围",
  value,
  onChange,
  captionLayout = "dropdown-years",
  clearable = true,
}: DateRangeTableFilterProps<TData, TValue>) {
  const [open, setOpen] = React.useState(false);
  const [tempStart, setTempStart] = React.useState<Date | undefined>(undefined);
  const [tempEnd, setTempEnd] = React.useState<Date | undefined>(undefined);
  // 获取原始值（优先使用 value，否则从 column 获取）
  const rawValue = React.useMemo(
    () => value ?? (column?.getFilterValue() as [Date, Date] | undefined),
    [value, column]
  );
  // 将日期范围转换为显示标签：格式化为 "2021-01-21~2022-01-01"
  const label = React.useMemo(() => {
    // 如果有临时日期范围，显示临时状态
    if (tempStart && tempEnd) {
      const startStr = ymd(tempStart);
      const endStr = ymd(tempEnd);
      return startStr && endStr ? [`${startStr} ~ ${endStr}`] : undefined;
    }
    // 如果有完整的日期范围，显示格式化的范围
    if (rawValue && Array.isArray(rawValue) && rawValue.length === 2) {
      const startStr = ymd(rawValue[0]);
      const endStr = ymd(rawValue[1]);
      return startStr && endStr ? [`${startStr} ~ ${endStr}`] : undefined;
    }
    return;
  }, [rawValue, tempStart, tempEnd]);
  // 将日期范围转换为 Calendar 组件需要的格式（Calendar 需要 { from, to } 格式）
  const calendarRange = React.useMemo(() => {
    // 如果有临时的日期范围，显示临时状态
    if (tempStart && tempEnd) {
      return {
        from: tempStart,
        to: tempEnd,
      };
    }
    // 如果只有临时的开始日期，只显示开始日期
    if (tempStart) {
      return {
        from: tempStart,
        to: undefined,
      };
    }
    // 否则显示当前选中的范围
    if (rawValue && Array.isArray(rawValue) && rawValue.length === 2) {
      return {
        from: rawValue[0],
        to: rawValue[1],
      };
    }
    return;
  }, [rawValue, tempStart, tempEnd]);

  const handleSelect = (
    _range: { from?: Date; to?: Date } | undefined,
    trigger?: Date
  ) => {
    if (!trigger) {
      return;
    }
    // 如果没有临时开始日期，设置开始日期（不关闭弹窗）
    if (!tempStart) {
      setTempStart(trigger);
      setTempEnd(undefined);
      return;
    }
    // 如果有开始日期，设置结束日期并完成选择
    let start = tempStart;
    let end = trigger;
    // 确保开始日期在结束日期之前
    if (dayjs(start).isAfter(dayjs(end))) {
      [start, end] = [end, start];
    }
    // 设置完整的日期范围，统一返回 [Date, Date] 格式
    const arrayFormat: [Date, Date] = [start, end];
    column?.setFilterValue(arrayFormat);
    onChange?.(arrayFormat);

    setTempStart(undefined);
    setTempEnd(undefined);
    setOpen(false); // 选择完成后关闭弹窗
  };

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    // 当弹窗关闭时，如果有未完成的临时选择，清空临时状态
    if (!isOpen) {
      setTempStart(undefined);
      setTempEnd(undefined);
    }
  };

  return (
    <Popover onOpenChange={handleOpenChange} open={open}>
      <PopoverTrigger asChild>
        <FilterButton selectedLabels={label} title={title} />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto overflow-hidden p-0">
        <Calendar
          captionLayout={captionLayout}
          classNames={{
            day: cn(
              "rounded-md",
              "hover:rounded-md",
              "[&>button]:hover:text-primary-foreground",
              "[&>button]:hover:rounded-md",
              // hover 样式：根据是否有 tempStart 设置不同的背景和文字颜色
              tempStart
                ? "hover:bg-primary [&>button]:hover:bg-primary"
                : "hover:bg-primary/60 [&>button]:hover:bg-primary/60",
              // tempStart 节点的样式：选择 button 元素上的 data-selected-single
              '[&>button[data-selected-single="true"]]:bg-primary/60',
              '[&>button[data-selected-single="true"]]:text-primary-foreground'
            ),
          }}
          defaultMonth={rawValue?.[0] || tempStart}
          locale={zhCN}
          mode="range"
          numberOfMonths={2}
          onSelect={handleSelect}
          selected={calendarRange}
          showOutsideDays={false}
        />
        {clearable && (
          <div className="flex items-center justify-end gap-2 border-t p-2">
            <Button
              disabled={!(tempStart || tempEnd || rawValue)}
              onClick={() => {
                setTempStart(undefined);
                setTempEnd(undefined);
                column?.setFilterValue(undefined);
                onChange?.(undefined);
                setOpen(false);
              }}
              size="sm"
              variant="ghost"
            >
              清除
            </Button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
