/**
 * 用户 Mock 数据
 *
 * - 固定 ID，支持幂等 seeding
 * - 包含通知已读状态字段
 *
 * lastReadNotificationSentAt: 水位线，sentAt <= 此时间的已发送通知视为已读
 * readNotificationIds: 水位线之后单独已读的通知 ID
 *
 * mock_user_01: 水位线 = mock_notif_03 的 sentAt (2026-02-10T12:00:00Z)，额外已读 05、06
 * mock_user_02: 水位线 = mock_notif_02 的 sentAt (2026-01-28T00:00:00Z)，额外已读 03、04
 * mock_user_03: 无水位线，已读 02、06
 * mock_user_04: 无水位线，已读 03
 */

import type { Prisma } from "../../generated/client";

type UserSeed = Prisma.UserCreateManyInput & { id: string };

export const mockUsers: UserSeed[] = [
  {
    id: "mock_user_01",
    name: "小明",
    lastReadNotificationSentAt: new Date("2026-02-10T12:00:00Z"),
    readNotificationIds: ["mock_notif_05", "mock_notif_06"],
  },
  {
    id: "mock_user_02",
    name: "小红",
    lastReadNotificationSentAt: new Date("2026-01-28T00:00:00Z"),
    readNotificationIds: ["mock_notif_03", "mock_notif_04"],
  },
  {
    id: "mock_user_03",
    name: "小刚",
    readNotificationIds: ["mock_notif_02", "mock_notif_06"],
  },
  {
    id: "mock_user_04",
    name: "小美",
    readNotificationIds: ["mock_notif_03"],
  },
];
