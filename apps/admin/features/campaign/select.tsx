"use client";

import { Select } from "@repo/ui";
import type { ComponentProps } from "react";

import { gtmTagOptions, typeOptions } from "./constants";
import { useCampaignFilterOptions } from "./hook";

const typeSelectOptions = typeOptions.map((opt) => ({
  key: opt.value,
  label: opt.label,
  value: opt.value,
}));

const gtmTagSelectOptions = gtmTagOptions.map((opt) => ({
  key: opt.value,
  label: opt.label,
  value: opt.value,
}));

type CampaignSelectProps = Omit<ComponentProps<typeof Select>, "options">;

/** 促销类型选择器 */
export function TypeSelect(props: CampaignSelectProps) {
  return (
    <Select
      options={typeSelectOptions}
      placeholder="请选择类型"
      searchable={false}
      {...props}
    />
  );
}

/** GTM 标签选择器 */
export function GtmTagSelect(props: CampaignSelectProps) {
  return (
    <Select
      options={gtmTagSelectOptions}
      placeholder="请选择GTM标签"
      searchable={false}
      {...props}
    />
  );
}

/** 促销选择器 */
export function CampaignSelect(props: CampaignSelectProps) {
  const { data, isLoading } = useCampaignFilterOptions();

  return (
    <Select
      loading={isLoading}
      options={data ?? []}
      placeholder="请选择促销"
      searchable={true}
      {...props}
    />
  );
}
