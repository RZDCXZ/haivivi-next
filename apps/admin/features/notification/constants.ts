import type { NotificationStatus } from "@repo/services/haivivi";

/** 状态选项 */
export const statusOptions = [
  { key: "DRAFT", label: "草稿", value: "DRAFT" as NotificationStatus },
  {
    key: "SCHEDULED",
    label: "待发送",
    value: "SCHEDULED" as NotificationStatus,
  },
  { key: "SENT", label: "已发送", value: "SENT" as NotificationStatus },
];

/** 状态颜色映射 */
export const statusColorClassNames: Record<NotificationStatus, string> = {
  DRAFT: "bg-red-500",
  SCHEDULED: "bg-yellow-500",
  SENT: "bg-lime-500",
};

/** 状态标签映射 */
export const statusLabels: Record<string, string> = Object.fromEntries(
  statusOptions.map((opt) => [opt.value, opt.label])
);
