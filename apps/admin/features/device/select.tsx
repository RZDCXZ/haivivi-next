"use client";

import type {
  DeviceSaleState,
  DeviceState,
  DeviceStockState,
} from "@repo/services/haivivi";
import { Select, type SelectProps } from "@repo/ui/components/select";

import { saleStateOptions, stateOptions, stockStateOptions } from "./constants";
import { useDeviceFilterOptions } from "./hook";

const stateSelectOptions = stateOptions.map((option) => ({
  key: option.value,
  label: option.label,
  value: option.value,
}));

const stockStateSelectOptions = stockStateOptions.map((option) => ({
  key: option.value,
  label: option.label,
  value: option.value,
}));

const saleStateSelectOptions = saleStateOptions.map((option) => ({
  key: option.value,
  label: option.label,
  value: option.value,
}));

type EnumSelectProps<TValue, TMultiple extends boolean = false> = Omit<
  SelectProps<TValue, TMultiple>,
  "options"
>;

export function StateSelect<TMultiple extends boolean = false>({
  placeholder = "请选择状态",
  ...props
}: EnumSelectProps<DeviceState, TMultiple>) {
  return (
    <Select<DeviceState, TMultiple>
      options={stateSelectOptions}
      placeholder={placeholder}
      searchable={false}
      {...props}
    />
  );
}

export function StockStateSelect<TMultiple extends boolean = false>({
  placeholder = "请选择库存状态",
  ...props
}: EnumSelectProps<DeviceStockState, TMultiple>) {
  return (
    <Select<DeviceStockState, TMultiple>
      options={stockStateSelectOptions}
      placeholder={placeholder}
      searchable={false}
      {...props}
    />
  );
}

export function SaleStateSelect<TMultiple extends boolean = false>({
  placeholder = "请选择销售状态",
  ...props
}: EnumSelectProps<DeviceSaleState, TMultiple>) {
  return (
    <Select<DeviceSaleState, TMultiple>
      options={saleStateSelectOptions}
      placeholder={placeholder}
      searchable={false}
      {...props}
    />
  );
}

export function MfrSelect<TMultiple extends boolean = false>({
  placeholder = "请选择制造商",
  ...props
}: Omit<SelectProps<string, TMultiple>, "options">) {
  const { data, isLoading } = useDeviceFilterOptions();

  return (
    <Select<string, TMultiple>
      loading={isLoading}
      options={data?.mfrOptions ?? []}
      placeholder={placeholder}
      searchable={true}
      {...props}
    />
  );
}

export function SellerSelect<TMultiple extends boolean = false>({
  placeholder = "请选择销售渠道",
  ...props
}: Omit<SelectProps<string, TMultiple>, "options">) {
  const { data, isLoading } = useDeviceFilterOptions();

  return (
    <Select<string, TMultiple>
      loading={isLoading}
      options={data?.sellerOptions ?? []}
      placeholder={placeholder}
      searchable={true}
      {...props}
    />
  );
}
