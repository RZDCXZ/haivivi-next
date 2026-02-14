import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * Lead 订阅邮箱
 * -----------------------------------------------------------------------------------------------*/

/** 订阅邮箱 */
export type Lead = {
  id: string;
  email: string; // 邮箱地址
  createdAt: Date; // 订阅时间
};

/** 订阅邮箱筛选条件 */
export type LeadFilter = {
  q?: string; // 邮箱模糊搜索
  createdAt?: [string, string]; // [startDate, endDate] ISO string
};

/** 订阅邮箱列表查询参数 */
export type ListLeadsQuery = Query<LeadFilter>;
