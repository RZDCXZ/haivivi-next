"use client";

import useSWR from "swr";

import { listDeviceFilterOptionsAction } from "./action";

export function useDeviceFilterOptions() {
  return useSWR("device-filter-options", () => listDeviceFilterOptionsAction());
}
