"use server";

import { listAllCampaigns } from "@repo/services/haivivi";

type CampaignFilterOption = {
  key: string;
  label: string;
  value: string;
};

export async function listCampaignFilterOptionsAction(): Promise<
  CampaignFilterOption[]
> {
  const campaigns = await listAllCampaigns();

  return campaigns
    .map((campaign) => ({
      key: campaign.id,
      label: campaign.name,
      value: campaign.id,
    }))
    .sort((a, b) => a.label.localeCompare(b.label, "zh-CN"));
}
