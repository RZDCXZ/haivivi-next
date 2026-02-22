"use server";

import { groupDevices } from "@repo/services/haivivi";

type DeviceFilterOption = {
  key: string;
  label: string;
  value: string;
};

type DeviceFilterOptions = {
  mfrOptions: DeviceFilterOption[];
  sellerOptions: DeviceFilterOption[];
};

function toOptions<T extends { count: number }>(
  rows: T[],
  getValue: (row: T) => string | null | undefined
): DeviceFilterOption[] {
  return rows
    .map((row) => ({
      count: row.count,
      value: getValue(row)?.trim() ?? "",
    }))
    .filter((item) => item.value.length > 0)
    .sort(
      (a, b) => b.count - a.count || a.value.localeCompare(b.value, "zh-CN")
    )
    .map((item) => ({
      key: item.value,
      label: item.value,
      value: item.value,
    }));
}

export async function listDeviceFilterOptionsAction(): Promise<DeviceFilterOptions> {
  const [mfrGroups, sellerGroups] = await Promise.all([
    groupDevices(["mfr"]),
    groupDevices(["seller"]),
  ]);

  return {
    mfrOptions: toOptions(mfrGroups, (row) => row.mfr),
    sellerOptions: toOptions(sellerGroups, (row) => row.seller),
  };
}
