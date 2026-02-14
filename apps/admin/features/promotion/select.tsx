"use client";

import { Select } from "@repo/ui";
import type { ComponentProps } from "react";

import { gtmTagOptions, typeOptions } from "./constants";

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

type PromotionSelectProps = Omit<ComponentProps<typeof Select>, "options">;

/** 促销类型选择器 */
export function TypeSelect(props: PromotionSelectProps) {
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
export function GtmTagSelect(props: PromotionSelectProps) {
  return (
    <Select
      options={gtmTagSelectOptions}
      placeholder="请选择GTM标签"
      searchable={false}
      {...props}
    />
  );
}
