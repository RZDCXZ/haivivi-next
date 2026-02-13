import type { Query } from "../../base/types";

/* -------------------------------------------------------------------------------------------------
 * Tag 标签
 * -----------------------------------------------------------------------------------------------*/

/** 标签 */
export type Tag = {
  id: string;
  name: string; // 标签名称
  color: string; // 颜色（HEX格式）
  createdAt: Date; // 创建时间
  updatedAt: Date; // 更新时间
};

/** 创建标签输入 */
export type CreateTagInput = Omit<Tag, "id" | "createdAt" | "updatedAt">;

/** 更新标签输入 */
export type UpdateTagInput = Partial<CreateTagInput>;

/** 标签筛选条件 */
export type TagFilter = {
  q?: string; // 按名称搜索
};

/** 标签列表查询参数 */
export type ListTagsQuery = Query<TagFilter>;
