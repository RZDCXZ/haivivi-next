import { db, type Prisma } from "@repo/db";

import type { Lead, LeadFilter, ListLeadsQuery } from "./types";

/**
 * 订阅邮箱服务
 *
 * 仅做数据访问，入参校验由上层（Actions）负责。
 */

function buildWhereClause(filter: LeadFilter): Prisma.LeadWhereInput {
  const { q, createdAt } = filter;
  const createdAtRange = createdAt
    ? { gte: new Date(createdAt[0]), lte: new Date(createdAt[1]) }
    : undefined;

  return {
    ...(q && {
      email: { contains: q, mode: "insensitive" as const },
    }),
    ...(createdAtRange && {
      createdAt: createdAtRange,
    }),
  };
}

/** 分页查询订阅邮箱列表 */
export function listLeads(query: ListLeadsQuery = {}): Promise<Lead[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  return db.lead.findMany({
    where: buildWhereClause(filter),
    orderBy: { createdAt: "desc" },
    skip,
    take: size,
  });
}

/** 统计订阅邮箱总数 */
export function countLeads(filter: LeadFilter = {}): Promise<number> {
  return db.lead.count({
    where: buildWhereClause(filter),
  });
}
