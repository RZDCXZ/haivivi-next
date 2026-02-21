import { db } from "@repo/db";

type CreateNotificationData = {
  title?: string;
  content?: string;
  type?: "SYSTEM" | "ACTIVITY" | "UPDATE";
  tags?: string[];
  targetLabels?: string[];
  sentAt?: Date | null;
};

let counter = 0;

const createdNotificationIds: string[] = [];
const createdUserIds: string[] = [];

export async function createNotification(data: CreateNotificationData = {}) {
  counter += 1;
  const record = await db.notification.create({
    data: {
      title: data.title ?? `Test Notification ${counter}`,
      content: data.content ?? `Content ${counter}`,
      type: data.type ?? "SYSTEM",
      tags: data.tags ?? [],
      targetLabels: data.targetLabels ?? [],
      sentAt: data.sentAt === undefined ? new Date() : data.sentAt,
    },
  });
  createdNotificationIds.push(record.id);
  return record;
}

type CreateUserData = {
  id?: string;
  name?: string;
  lastReadNotificationSentAt?: Date | null;
  readNotificationIds?: string[];
};

export async function createUser(data: CreateUserData = {}) {
  counter += 1;
  const record = await db.user.create({
    data: {
      id: data.id ?? `test-user-${counter}`,
      name: data.name ?? `Test User ${counter}`,
      lastReadNotificationSentAt: data.lastReadNotificationSentAt ?? null,
      readNotificationIds: data.readNotificationIds ?? [],
    },
  });
  createdUserIds.push(record.id);
  return record;
}

/**
 * 清理所有由 factory 创建的测试数据
 */
export async function cleanupFactory() {
  if (createdNotificationIds.length > 0) {
    await db.notification.deleteMany({
      where: { id: { in: createdNotificationIds } },
    });
    createdNotificationIds.length = 0;
  }
  if (createdUserIds.length > 0) {
    await db.user.deleteMany({
      where: { id: { in: createdUserIds } },
    });
    createdUserIds.length = 0;
  }
}
