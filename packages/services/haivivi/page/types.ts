import type { Query } from "../../base/types";

/* -------------------------------------------------------------------------------------------------
 * Page 页面
 * -----------------------------------------------------------------------------------------------*/

/** 页面 */
export type Page = {
  id: number;
  name: string; // 名称
};

/** 创建页面输入 */
export type CreatePageInput = Omit<Page, "id">;

/** 更新页面输入 */
export type UpdatePageInput = Partial<CreatePageInput>;

/** 页面筛选条件 */
export type PageFilter = {
  search?: string; // 搜索关键词
};

/** 页面列表查询参数 */
export type ListPagesQuery = Query<PageFilter>;
