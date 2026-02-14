import { db } from "@repo/db";

import type { Lead, LeadFilter, ListLeadsQuery } from "./types";

/**
 * Lead 服务函数
 *
 * 服务层只负责数据库操作，输入验证由业务层（Actions）处理
 */

const buildWhereClause = ({ q, createdAt }: LeadFilter) => {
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
};

/** 获取订阅邮箱列表 */
export async function listLeads(query: ListLeadsQuery = {}): Promise<Lead[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  const leads = await db.lead.findMany({
    where: buildWhereClause(filter),
    orderBy: { createdAt: "desc" },
    skip,
    take: size,
  });

  return leads;
}

/** 获取订阅邮箱列表总数 */
export async function countLeads(filter: LeadFilter = {}): Promise<number> {
  return await db.lead.count({
    where: buildWhereClause(filter),
  });
}
