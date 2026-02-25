import type { Page } from "@repo/db";

import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * Page 页面 - Prisma re-exports
 * -----------------------------------------------------------------------------------------------*/

export type { Page };

/**
 * 创建页面入参
 *
 * 不含 id（自增）。
 */
export type CreatePageInput = Omit<Page, "id">;

/**
 * 更新页面入参
 *
 * 字段均可选。
 */
export type UpdatePageInput = Partial<CreatePageInput>;

/**
 * 列表/统计筛选条件
 */
export type PageFilter = {
  /** 搜索关键词 */
  search?: string;
};

/**
 * 列表查询参数
 *
 * 分页（Query） + PageFilter。
 */
export type ListPagesQuery = Query<PageFilter>;
