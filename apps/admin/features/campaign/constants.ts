/**
 * 促销（Campaign）模块枚举常量（与 schema CampaignType / GtmTag 一致）
 */

/** 类型选项 */
export const typeOptions = [
  { label: "会员时长", value: "MEMBERSHIP_DURATION" },
  { label: "小塑像", value: "FIGURINE" },
];

/** GTM 标签选项 */
export const gtmTagOptions = [
  { label: "普通会员", value: "ORDINARY" },
  { label: "创始会员", value: "FOUNDER" },
  { label: "先锋会员", value: "PIONEER" },
];

/** 类型标签映射 */
export const typeLabels: Record<string, string> = Object.fromEntries(
  typeOptions.map((opt) => [opt.value, opt.label])
);

/** GTM 标签映射 */
export const gtmTagLabels: Record<string, string> = Object.fromEntries(
  gtmTagOptions.map((opt) => [opt.value, opt.label])
);
