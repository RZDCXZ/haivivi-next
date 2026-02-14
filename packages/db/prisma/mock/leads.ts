/**
 * 订阅邮箱 Mock 数据
 *
 * - 固定 ID，支持幂等 upsert
 * - 模拟不同邮箱供应商的用户订阅
 */

import type { Prisma } from "../../generated/client";

/** Mock 数据要求 id 必填，确保固定 ID 幂等 */
type LeadSeed = Prisma.LeadCreateInput & { id: string };

export const mockLeads: LeadSeed[] = [
  {
    id: "mock_lead_01",
    email: "alice@example.com",
    createdAt: new Date("2025-12-01T09:15:00.000Z"),
  },
  {
    id: "mock_lead_02",
    email: "bob@gmail.com",
    createdAt: new Date("2025-12-05T14:30:00.000Z"),
  },
  {
    id: "mock_lead_03",
    email: "carol@outlook.com",
    createdAt: new Date("2025-12-10T11:00:00.000Z"),
  },
  {
    id: "mock_lead_04",
    email: "david@yahoo.com",
    createdAt: new Date("2025-12-18T16:45:00.000Z"),
  },
  {
    id: "mock_lead_05",
    email: "emma@163.com",
    createdAt: new Date("2025-12-25T08:20:00.000Z"),
  },
  {
    id: "mock_lead_06",
    email: "frank@qq.com",
    createdAt: new Date("2026-01-03T10:10:00.000Z"),
  },
  {
    id: "mock_lead_07",
    email: "grace@icloud.com",
    createdAt: new Date("2026-01-10T13:55:00.000Z"),
  },
  {
    id: "mock_lead_08",
    email: "henry@hotmail.com",
    createdAt: new Date("2026-01-17T16:43:34.000Z"),
  },
  {
    id: "mock_lead_09",
    email: "iris@proton.me",
    createdAt: new Date("2026-01-22T09:30:00.000Z"),
  },
  {
    id: "mock_lead_10",
    email: "jack@fastmail.com",
    createdAt: new Date("2026-01-28T15:00:00.000Z"),
  },
  {
    id: "mock_lead_11",
    email: "kate@gmail.com",
    createdAt: new Date("2026-02-03T11:20:00.000Z"),
  },
  {
    id: "mock_lead_12",
    email: "leo@example.org",
    createdAt: new Date("2026-02-10T14:05:00.000Z"),
  },
];
