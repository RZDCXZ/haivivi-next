import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * Notification 通知
 * -----------------------------------------------------------------------------------------------*/

/** 通知类型 */
export type NotificationType = "SYSTEM" | "ACTIVITY" | "UPDATE";

/** 通知状态（由 sentAt 推断，非数据库字段） */
export type NotificationStatus = "DRAFT" | "SCHEDULED" | "SENT";

/** 通知（数据库原始字段） */
export type NotificationRecord = {
  id: string;
  title: string;
  content: string;
  type: NotificationType;
  tags: string[];
  targetLabels: string[];
  linkType: string | null;
  linkUrl: string | null;
  sentAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

/** 通知（含推断状态） */
export type Notification = NotificationRecord & {
  status: NotificationStatus;
};

/** 创建通知输入 */
export type CreateNotificationInput = Omit<
  NotificationRecord,
  "id" | "createdAt" | "updatedAt"
>;

/** 更新通知输入 */
export type UpdateNotificationInput = Partial<CreateNotificationInput>;

/** 通知筛选条件 */
export type NotificationFilter = {
  q?: string;
  status?: NotificationStatus;
  tags?: string[];
  sentAtFrom?: Date;
  sentAtTo?: Date;
};

/** 通知列表查询参数 */
export type ListNotificationsQuery = Query<NotificationFilter>;
