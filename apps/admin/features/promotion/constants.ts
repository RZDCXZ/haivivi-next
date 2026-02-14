/**
 * 促销模块枚举常量
 */

/** 类型选项 */
export const typeOptions = [
  { label: "会员时长", value: "membership_duration" },
  { label: "小塑像", value: "figurine" },
];

/** GTM 标签选项 */
export const gtmTagOptions = [
  { label: "普通会员", value: "ordinary" },
  { label: "创始会员", value: "founder" },
  { label: "先锋会员", value: "pioneer" },
];

/** 类型标签映射 */
export const typeLabels: Record<string, string> = Object.fromEntries(
  typeOptions.map((opt) => [opt.value, opt.label])
);

/** GTM 标签映射 */
export const gtmTagLabels: Record<string, string> = Object.fromEntries(
  gtmTagOptions.map((opt) => [opt.value, opt.label])
);
