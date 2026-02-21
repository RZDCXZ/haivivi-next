import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { buildSentAtWhereClause } from "./service";

const NOW = new Date("2026-02-21T12:00:00Z");

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(NOW);
});

afterEach(() => {
  vi.useRealTimers();
});

describe("buildSentAtWhereClause", () => {
  /* -----------------------------------------------------------------------
   * 单独筛选：仅 status
   * ---------------------------------------------------------------------*/

  it("DRAFT → sentAt: null", () => {
    expect(buildSentAtWhereClause("DRAFT")).toEqual({ sentAt: null });
  });

  it("SENT → sentAt lte now", () => {
    expect(buildSentAtWhereClause("SENT")).toEqual({
      sentAt: { lte: NOW },
    });
  });

  it("SCHEDULED → sentAt gt now", () => {
    expect(buildSentAtWhereClause("SCHEDULED")).toEqual({
      sentAt: { gt: NOW },
    });
  });

  it("无 status → 空对象", () => {
    expect(buildSentAtWhereClause()).toEqual({});
  });

  /* -----------------------------------------------------------------------
   * 单独筛选：仅日期范围
   * ---------------------------------------------------------------------*/

  it("仅 sentAtFrom", () => {
    const from = new Date("2026-02-10T00:00:00Z");
    expect(buildSentAtWhereClause(undefined, from)).toEqual({
      sentAt: { gte: from },
    });
  });

  it("仅 sentAtTo", () => {
    const to = new Date("2026-02-28T23:59:59Z");
    expect(buildSentAtWhereClause(undefined, undefined, to)).toEqual({
      sentAt: { lte: to },
    });
  });

  it("sentAtFrom + sentAtTo", () => {
    const from = new Date("2026-02-10T00:00:00Z");
    const to = new Date("2026-02-28T23:59:59Z");
    expect(buildSentAtWhereClause(undefined, from, to)).toEqual({
      sentAt: { gte: from, lte: to },
    });
  });

  /* -----------------------------------------------------------------------
   * 组合筛选：status + 日期范围（核心 bug 场景）
   * ---------------------------------------------------------------------*/

  it("SENT + sentAtTo 在未来：lte 应取 min(now, sentAtTo) = now", () => {
    const from = new Date("2026-02-19T00:00:00Z");
    const to = new Date("2026-02-28T23:59:59Z"); // 未来，大于 now

    const result = buildSentAtWhereClause("SENT", from, to);

    expect(result).toEqual({
      sentAt: { lte: NOW, gte: from },
    });
  });

  it("SENT + sentAtTo 在过去：lte 应取 min(now, sentAtTo) = sentAtTo", () => {
    const from = new Date("2026-02-10T00:00:00Z");
    const to = new Date("2026-02-15T00:00:00Z"); // 过去，小于 now

    const result = buildSentAtWhereClause("SENT", from, to);

    expect(result).toEqual({
      sentAt: { lte: to, gte: from },
    });
  });

  it("SCHEDULED + sentAtFrom 在过去：不会放宽 gt now 的约束", () => {
    const from = new Date("2026-01-01T00:00:00Z"); // 过去
    const to = new Date("2026-03-31T23:59:59Z");

    const result = buildSentAtWhereClause("SCHEDULED", from, to);

    expect(result).toEqual({
      sentAt: { gt: NOW, gte: from, lte: to },
    });
  });

  it("DRAFT + 无日期范围：返回 sentAt: null", () => {
    expect(buildSentAtWhereClause("DRAFT")).toEqual({ sentAt: null });
  });

  it("DRAFT + sentAtFrom：互斥，不可能匹配任何记录", () => {
    const from = new Date("2026-02-19T00:00:00Z");

    const result = buildSentAtWhereClause("DRAFT", from);
    expect(result).toEqual({
      AND: [{ sentAt: null }, { sentAt: { gte: from } }],
    });
  });

  it("DRAFT + sentAtTo：互斥，不可能匹配任何记录", () => {
    const to = new Date("2026-02-28T23:59:59Z");

    const result = buildSentAtWhereClause("DRAFT", undefined, to);
    expect(result).toEqual({
      AND: [{ sentAt: null }, { sentAt: { lte: to } }],
    });
  });

  it("DRAFT + sentAtFrom + sentAtTo：互斥，不可能匹配任何记录", () => {
    const from = new Date("2026-02-19T00:00:00Z");
    const to = new Date("2026-02-28T23:59:59Z");

    const result = buildSentAtWhereClause("DRAFT", from, to);
    expect(result).toEqual({
      AND: [{ sentAt: null }, { sentAt: { gte: from, lte: to } }],
    });
  });
});
