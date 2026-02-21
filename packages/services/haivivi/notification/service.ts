import { db } from "@repo/db";

import type {
  ListNotificationsQuery,
  Notification,
  NotificationFilter,
  NotificationRecord,
  NotificationStatus,
} from "./types";

/** 由 sentAt 推断通知状态 */
export function inferStatus(sentAt: Date | null): NotificationStatus {
  if (!sentAt) {
    return "DRAFT";
  }
  return sentAt <= new Date() ? "SENT" : "SCHEDULED";
}

/**
 * 构建 sentAt 的合并查询条件（status 推断 + 日期范围筛选）
 *
 * status 和日期范围都映射到 sentAt 字段，需合并为一个条件对象。
 */
export function buildSentAtWhereClause(
  status?: NotificationStatus,
  sentAtFrom?: Date,
  sentAtTo?: Date
) {
  const rangeConditions = buildRangeConditions(sentAtFrom, sentAtTo);

  if (status === "DRAFT") {
    if (rangeConditions) {
      return { AND: [{ sentAt: null }, { sentAt: rangeConditions }] };
    }
    return { sentAt: null };
  }

  const now = new Date();
  const conditions: Record<string, Date> = {};

  if (status === "SCHEDULED") {
    conditions.gt = now;
  }
  if (status === "SENT") {
    conditions.lte = now;
  }

  if (rangeConditions) {
    if (rangeConditions.gte) {
      conditions.gte = rangeConditions.gte;
    }
    if (rangeConditions.lte) {
      conditions.lte = minDate(conditions.lte, rangeConditions.lte);
    }
  }

  if (Object.keys(conditions).length === 0) {
    return {};
  }
  return { sentAt: conditions };
}

const buildWhereClause = ({
  q,
  status,
  tags,
  sentAtFrom,
  sentAtTo,
}: NotificationFilter) => ({
  ...(q && {
    OR: [
      { title: { contains: q, mode: "insensitive" as const } },
      { tags: { hasSome: [q] } },
    ],
  }),
  ...buildSentAtWhereClause(status, sentAtFrom, sentAtTo),
  ...(tags && tags.length > 0 && { tags: { hasSome: tags } }),
});

/** 获取通知列表 */
export async function listNotifications(
  query: ListNotificationsQuery = {}
): Promise<Notification[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  const records = await db.notification.findMany({
    where: buildWhereClause(filter),
    orderBy: { createdAt: "desc" },
    skip,
    take: size,
  });

  return records.map(toNotification);
}

/** 获取通知列表总数 */
export async function countNotifications(
  filter: NotificationFilter = {}
): Promise<number> {
  return await db.notification.count({
    where: buildWhereClause(filter),
  });
}

/**
 * 统计各状态的通知数量（status 是推断字段，无法用 groupBy）
 *
 * 排除 status 筛选条件本身，避免选中某状态后其他状态计数归零。
 */
export async function countNotificationsByStatus(
  filter: NotificationFilter = {}
): Promise<Map<string, number>> {
  const { status: _omit, ...rest } = filter;
  const now = new Date();

  const baseWhere = buildWhereClause(rest);

  const [draft, scheduled, sent] = await Promise.all([
    db.notification.count({ where: { AND: [baseWhere, { sentAt: null }] } }),
    db.notification.count({
      where: { AND: [baseWhere, { sentAt: { gt: now } }] },
    }),
    db.notification.count({
      where: { AND: [baseWhere, { sentAt: { lte: now } }] },
    }),
  ]);

  return new Map([
    ["DRAFT", draft],
    ["SCHEDULED", scheduled],
    ["SENT", sent],
  ]);
}

/** 获取单个通知 */
export async function getNotification(
  id: string
): Promise<Notification | null> {
  const record = await db.notification.findUnique({
    where: { id },
  });

  return record ? toNotification(record) : null;
}

/** 删除通知 */
export async function deleteNotification(id: string) {
  return await db.notification.delete({ where: { id } });
}

/* ---------------------------------------------------------------------------
 * 通知已读追踪
 *
 * 数据全部存在 User 表上：
 * - lastReadNotificationSentAt: 水位线，sentAt <= 此时间的通知视为已读
 * - readNotificationIds: 水位线之后单独已读的通知 ID
 *
 * 水位线仅在所有未读通知都被读完时才推进，推进时清空 readNotificationIds。
 * -------------------------------------------------------------------------*/

/**
 * 标记单条通知已读
 *
 * 1. 将 notificationId 加入 readNotificationIds（已存在则跳过）
 * 2. 检查水位线之后的所有已发送通知是否全部已读
 * 3. 若全部已读 → 推进水位线到最大 sentAt，清空 readNotificationIds
 */
export async function markAsRead(notificationId: string, userId: string) {
  const user = await db.user.findUniqueOrThrow({
    where: { id: userId },
    select: { readNotificationIds: true, lastReadNotificationSentAt: true },
  });

  if (user.readNotificationIds.includes(notificationId)) {
    return;
  }

  const updatedIds = [...user.readNotificationIds, notificationId];

  const now = new Date();
  const sentNotifications = await db.notification.findMany({
    where: {
      sentAt: {
        ...(user.lastReadNotificationSentAt
          ? { gt: user.lastReadNotificationSentAt }
          : {}),
        lte: now,
      },
    },
    orderBy: { sentAt: "asc" },
    select: { id: true, sentAt: true, targetLabels: true },
  });

  const userLabels: string[] = [];
  const targeted = sentNotifications.filter((n) =>
    isTargetedAtUser(n.targetLabels, userLabels)
  );
  const readSet = new Set(updatedIds);
  const allRead =
    targeted.length > 0 && targeted.every((n) => readSet.has(n.id));

  if (allRead) {
    const maxSentAt = sentNotifications.at(-1)?.sentAt;
    await db.user.update({
      where: { id: userId },
      data: {
        readNotificationIds: [],
        lastReadNotificationSentAt: maxSentAt,
      },
    });
  } else {
    await db.user.update({
      where: { id: userId },
      data: { readNotificationIds: updatedIds },
    });
  }
}

/**
 * 标记所有通知已读
 *
 * 将水位线推进到当前最晚的已发送通知的 sentAt，清空 readNotificationIds。
 */
export async function markAllAsRead(userId: string) {
  const now = new Date();
  const lastSent = await db.notification.findFirst({
    where: { sentAt: { lte: now } },
    orderBy: { sentAt: "desc" },
    select: { sentAt: true },
  });

  if (!lastSent?.sentAt) {
    return;
  }

  await db.user.update({
    where: { id: userId },
    data: {
      readNotificationIds: [],
      lastReadNotificationSentAt: lastSent.sentAt,
    },
  });
}

/**
 * 查询用户的未读通知列表
 *
 * 返回 sentAt <= 当前时间（已发送）、面向该用户、且未读的通知。
 */
export async function listUnreadNotifications(userId: string) {
  const now = new Date();
  const user = await db.user.findUniqueOrThrow({
    where: { id: userId },
    select: { readNotificationIds: true, lastReadNotificationSentAt: true },
  });

  const userLabels: string[] = [];

  const sentNotifications = await db.notification.findMany({
    where: {
      sentAt: {
        ...(user.lastReadNotificationSentAt
          ? { gt: user.lastReadNotificationSentAt }
          : {}),
        lte: now,
      },
    },
    orderBy: { sentAt: "desc" },
  });

  const readSet = new Set(user.readNotificationIds);

  return sentNotifications.filter((n) => {
    if (!isTargetedAtUser(n.targetLabels, userLabels)) {
      return false;
    }
    return !readSet.has(n.id);
  });
}

/**
 * 查询用户的未读通知数量
 */
export async function countUnreadNotifications(
  userId: string
): Promise<number> {
  const list = await listUnreadNotifications(userId);
  return list.length;
}

/* ---------------------------------------------------------------------------
 * 内部工具函数
 * -------------------------------------------------------------------------*/

/** 将数据库记录转为带推断状态的通知对象 */
function toNotification(record: NotificationRecord): Notification {
  return { ...record, status: inferStatus(record.sentAt) };
}

function buildRangeConditions(
  from: Date | undefined,
  to: Date | undefined
): Record<string, Date> | null {
  const range: Record<string, Date> = {};
  if (from) {
    range.gte = from;
  }
  if (to) {
    range.lte = to;
  }
  return Object.keys(range).length > 0 ? range : null;
}

function minDate(a: Date | undefined, b: Date): Date {
  return a && a < b ? a : b;
}

/**
 * 判断通知是否面向该用户
 *
 * targetLabels 为空表示全体成员；
 * 未来 User 增加 labels 字段后，改为检查交集。
 */
function isTargetedAtUser(
  targetLabels: string[],
  _userLabels: string[]
): boolean {
  if (targetLabels.length === 0) {
    return true;
  }
  // 未来: return targetLabels.some(l => _userLabels.includes(l));
  return true;
}
