"use client";

import { TreeSelect, type TreeSelectProps } from "@repo/ui/components/select";

import { cityTreeData } from "./district.data";

type CitySelectProps<TMultiple extends boolean = false> = Omit<
  TreeSelectProps<undefined, TMultiple>,
  "data"
>;

export function CitySelect<TMultiple extends boolean = false>({
  placeholder = "请选择激活城市",
  searchPlaceholder = "搜索省份或城市...",
  ...props
}: CitySelectProps<TMultiple>) {
  return (
    <TreeSelect<undefined, TMultiple>
      data={cityTreeData}
      placeholder={placeholder}
      searchPlaceholder={searchPlaceholder}
      {...props}
    />
  );
}
