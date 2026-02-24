"use client";

import useSWR from "swr";

import { listCampaignFilterOptionsAction } from "./action";

export function useCampaignFilterOptions() {
  return useSWR("campaign-filter-options", () =>
    listCampaignFilterOptionsAction()
  );
}
