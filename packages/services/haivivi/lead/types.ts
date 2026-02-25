import type { Lead } from "@repo/db";

import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * Lead 订阅邮箱 - Prisma re-exports
 * -----------------------------------------------------------------------------------------------*/

export type { Lead };

/**
 * 列表/统计筛选条件
 */
export type LeadFilter = {
  /** 邮箱模糊搜索 */
  q?: string;
  /** [startDate, endDate] ISO string */
  createdAt?: [string, string];
};

/**
 * 列表查询参数
 *
 * 分页（Query） + LeadFilter。
 */
export type ListLeadsQuery = Query<LeadFilter>;
