import type { Notification as NotificationRecord } from "@repo/db";

import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * Notification 通知 - Prisma re-exports
 *
 * Prisma 模型名为 Notification，此处 re-export 为 NotificationRecord
 * 以区分带计算字段 status 的服务层 Notification 类型。
 * -----------------------------------------------------------------------------------------------*/

export type { NotificationRecord };

/** 通知状态（由 sentAt 推断，非数据库字段） */
export type NotificationStatus = "DRAFT" | "SCHEDULED" | "SENT";

/** 通知（含推断状态） */
export type Notification = NotificationRecord & {
  status: NotificationStatus;
};

/**
 * 创建通知输入
 *
 * 不含 id、createdAt、updatedAt。
 */
export type CreateNotificationInput = Omit<
  NotificationRecord,
  "id" | "createdAt" | "updatedAt"
>;

/**
 * 更新通知输入
 *
 * 字段均可选。
 */
export type UpdateNotificationInput = Partial<CreateNotificationInput>;

/**
 * 列表/统计筛选条件
 */
export type NotificationFilter = {
  /** 搜索关键词 */
  q?: string;
  /** 状态筛选 */
  status?: NotificationStatus;
  /** 标签筛选 */
  tags?: string[];
  /** 发送时间范围起始 */
  sentAtFrom?: Date;
  /** 发送时间范围截止 */
  sentAtTo?: Date;
};

/**
 * 列表查询参数
 *
 * 分页（Query） + NotificationFilter。
 */
export type ListNotificationsQuery = Query<NotificationFilter>;
