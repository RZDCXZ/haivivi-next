import { describe, expect, it } from "vitest";

import {
  countNotifications,
  countNotificationsByStatus,
  countUnreadNotifications,
  deleteNotification,
  getNotification,
  inferStatus,
  listNotifications,
  listUnreadNotifications,
  markAllAsRead,
  markAsRead,
} from "../haivivi/notification/service";
import { createNotification, createUser } from "./helpers/factory";
import { setupTestDatabase } from "./helpers/setup";

setupTestDatabase();

/* ---------------------------------------------------------------------------
 * inferStatus
 * -------------------------------------------------------------------------*/

describe("inferStatus", () => {
  it("sentAt 为 null 时返回 DRAFT", () => {
    expect(inferStatus(null)).toBe("DRAFT");
  });

  it("sentAt 为过去时间时返回 SENT", () => {
    const past = new Date(Date.now() - 60_000);
    expect(inferStatus(past)).toBe("SENT");
  });

  it("sentAt 为未来时间时返回 SCHEDULED", () => {
    const future = new Date(Date.now() + 60_000 * 60);
    expect(inferStatus(future)).toBe("SCHEDULED");
  });
});

/* ---------------------------------------------------------------------------
 * CRUD
 * -------------------------------------------------------------------------*/

describe("listNotifications / countNotifications", () => {
  it("返回通知列表并包含推断的 status", async () => {
    await createNotification({
      title: "已发送",
      sentAt: new Date(Date.now() - 60_000),
    });
    await createNotification({ title: "草稿", sentAt: null });

    const list = await listNotifications();
    expect(list).toHaveLength(2);
    expect(list.every((n) => "status" in n)).toBe(true);

    const count = await countNotifications();
    expect(count).toBe(2);
  });

  it("按分页返回结果", async () => {
    for (let i = 0; i < 5; i++) {
      await createNotification({ title: `N${i}` });
    }

    const page0 = await listNotifications({ page: 0, size: 2 });
    expect(page0).toHaveLength(2);

    const page1 = await listNotifications({ page: 1, size: 2 });
    expect(page1).toHaveLength(2);

    const page2 = await listNotifications({ page: 2, size: 2 });
    expect(page2).toHaveLength(1);
  });

  it("按关键词 q 搜索标题", async () => {
    await createNotification({ title: "系统维护通知" });
    await createNotification({ title: "活动上线" });

    const result = await listNotifications({ q: "维护" });
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("系统维护通知");
  });

  it("按关键词 q 搜索标签", async () => {
    await createNotification({ title: "A", tags: ["重要"] });
    await createNotification({ title: "B", tags: ["一般"] });

    const result = await listNotifications({ q: "重要" });
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("A");
  });

  it("按 status 筛选", async () => {
    await createNotification({ sentAt: null });
    await createNotification({ sentAt: new Date(Date.now() - 60_000) });
    await createNotification({ sentAt: new Date(Date.now() + 3_600_000) });

    const drafts = await listNotifications({ status: "DRAFT" });
    expect(drafts).toHaveLength(1);
    expect(drafts[0].status).toBe("DRAFT");

    const sent = await listNotifications({ status: "SENT" });
    expect(sent).toHaveLength(1);
    expect(sent[0].status).toBe("SENT");

    const scheduled = await listNotifications({ status: "SCHEDULED" });
    expect(scheduled).toHaveLength(1);
    expect(scheduled[0].status).toBe("SCHEDULED");
  });

  it("按日期范围 sentAtFrom/sentAtTo 筛选", async () => {
    const feb10 = new Date("2026-02-10T00:00:00Z");
    const feb15 = new Date("2026-02-15T00:00:00Z");
    const feb20 = new Date("2026-02-20T00:00:00Z");

    await createNotification({ title: "Feb10", sentAt: feb10 });
    await createNotification({ title: "Feb15", sentAt: feb15 });
    await createNotification({ title: "Feb20", sentAt: feb20 });

    const result = await listNotifications({
      sentAtFrom: new Date("2026-02-12T00:00:00Z"),
      sentAtTo: new Date("2026-02-18T00:00:00Z"),
    });
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("Feb15");
  });

  it("status + 日期范围组合筛选", async () => {
    const past1 = new Date("2026-02-05T00:00:00Z");
    const past2 = new Date("2026-02-15T00:00:00Z");

    await createNotification({ title: "早期已发送", sentAt: past1 });
    await createNotification({ title: "近期已发送", sentAt: past2 });
    await createNotification({ sentAt: null });

    const result = await listNotifications({
      status: "SENT",
      sentAtFrom: new Date("2026-02-10T00:00:00Z"),
      sentAtTo: new Date("2026-02-20T00:00:00Z"),
    });
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("近期已发送");
  });
});

describe("getNotification", () => {
  it("按 ID 获取通知", async () => {
    const created = await createNotification({ title: "找我" });
    const found = await getNotification(created.id);
    expect(found).not.toBeNull();
    expect(found?.title).toBe("找我");
    expect(found?.status).toBeDefined();
  });

  it("不存在时返回 null", async () => {
    const found = await getNotification("non-existent-id");
    expect(found).toBeNull();
  });
});

describe("deleteNotification", () => {
  it("删除通知", async () => {
    const created = await createNotification();
    await deleteNotification(created.id);

    const found = await getNotification(created.id);
    expect(found).toBeNull();
  });
});

/* ---------------------------------------------------------------------------
 * countNotificationsByStatus
 * -------------------------------------------------------------------------*/

describe("countNotificationsByStatus", () => {
  it("正确统计各状态数量", async () => {
    await createNotification({ sentAt: null });
    await createNotification({ sentAt: null });
    await createNotification({ sentAt: new Date(Date.now() - 60_000) });
    await createNotification({ sentAt: new Date(Date.now() + 3_600_000) });

    const facets = await countNotificationsByStatus();
    expect(facets.get("DRAFT")).toBe(2);
    expect(facets.get("SENT")).toBe(1);
    expect(facets.get("SCHEDULED")).toBe(1);
  });

  it("受日期范围筛选影响", async () => {
    const feb10 = new Date("2026-02-10T00:00:00Z");
    const feb20 = new Date("2026-02-20T00:00:00Z");

    await createNotification({ sentAt: feb10 });
    await createNotification({ sentAt: feb20 });
    await createNotification({ sentAt: null });

    const facets = await countNotificationsByStatus({
      sentAtFrom: new Date("2026-02-15T00:00:00Z"),
      sentAtTo: new Date("2026-02-25T00:00:00Z"),
    });
    expect(facets.get("SENT")).toBe(1);
    expect(facets.get("DRAFT")).toBe(0);
  });
});

/* ---------------------------------------------------------------------------
 * 已读追踪
 * -------------------------------------------------------------------------*/

describe("markAsRead / markAllAsRead", () => {
  it("markAsRead 将通知 ID 加入 readNotificationIds", async () => {
    const user = await createUser();
    const n = await createNotification({
      sentAt: new Date(Date.now() - 60_000),
    });

    await markAsRead(n.id, user.id);

    const unread = await countUnreadNotifications(user.id);
    expect(unread).toBe(0);
  });

  it("markAsRead 重复调用不会重复添加", async () => {
    const user = await createUser();
    const n1 = await createNotification({
      sentAt: new Date(Date.now() - 120_000),
    });
    await createNotification({ sentAt: new Date(Date.now() - 60_000) });

    await markAsRead(n1.id, user.id);
    await markAsRead(n1.id, user.id);

    const unread = await listUnreadNotifications(user.id);
    expect(unread).toHaveLength(1);
  });

  it("所有通知已读后推进水位线", async () => {
    const user = await createUser();
    const n1 = await createNotification({
      sentAt: new Date(Date.now() - 120_000),
    });
    const n2 = await createNotification({
      sentAt: new Date(Date.now() - 60_000),
    });

    await markAsRead(n1.id, user.id);
    await markAsRead(n2.id, user.id);

    const unread = await countUnreadNotifications(user.id);
    expect(unread).toBe(0);
  });

  it("markAllAsRead 将所有已发送通知标记为已读", async () => {
    const user = await createUser();
    await createNotification({ sentAt: new Date(Date.now() - 120_000) });
    await createNotification({ sentAt: new Date(Date.now() - 60_000) });
    await createNotification({ sentAt: null });

    await markAllAsRead(user.id);

    const unread = await countUnreadNotifications(user.id);
    expect(unread).toBe(0);
  });

  it("markAllAsRead 后新通知仍为未读", async () => {
    const user = await createUser();
    await createNotification({ sentAt: new Date(Date.now() - 120_000) });

    await markAllAsRead(user.id);

    await createNotification({ sentAt: new Date(Date.now() - 10_000) });

    const unread = await countUnreadNotifications(user.id);
    expect(unread).toBe(1);
  });
});

describe("listUnreadNotifications / countUnreadNotifications", () => {
  it("返回用户未读的已发送通知", async () => {
    const user = await createUser();
    await createNotification({
      title: "已发",
      sentAt: new Date(Date.now() - 60_000),
    });
    await createNotification({ title: "草稿", sentAt: null });
    await createNotification({
      title: "待发",
      sentAt: new Date(Date.now() + 3_600_000),
    });

    const unread = await listUnreadNotifications(user.id);
    expect(unread).toHaveLength(1);
    expect(unread[0].title).toBe("已发");
  });

  it("水位线之前的通知不计为未读", async () => {
    const watermark = new Date(Date.now() - 60_000);
    const user = await createUser({ lastReadNotificationSentAt: watermark });

    await createNotification({
      title: "旧通知",
      sentAt: new Date(watermark.getTime() - 60_000),
    });
    await createNotification({
      title: "新通知",
      sentAt: new Date(Date.now() - 10_000),
    });

    const unread = await listUnreadNotifications(user.id);
    expect(unread).toHaveLength(1);
    expect(unread[0].title).toBe("新通知");
  });
});
