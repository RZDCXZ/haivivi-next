import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * Promotion 促销
 * -----------------------------------------------------------------------------------------------*/

/** 小塑像简要信息（关联在 Promotion 中） */
export type FigurineInfo = {
  id: string;
  name: string;
  avatar: string | null;
};

/** 促销 */
export type Promotion = {
  id: string;
  name: string; // 促销名称
  type: string; // membership_duration | figurine
  figurineId: string | null; // 关联小塑像 ID
  quantity: number; // 资源数量
  gtmTag: string | null; // ordinary | founder | pioneer
  figurine: FigurineInfo | null; // 关联的小塑像信息
  createdAt: Date;
  updatedAt: Date;
};

/** 促销筛选条件 */
export type PromotionFilter = {
  q?: string; // 搜索关键词（名称模糊搜索）
  type?: string | string[]; // 类型匹配（支持多选）
  gtmTag?: string | string[]; // GTM 标签匹配（支持多选）
};

/** 促销可聚合字段 */
export type PromotionGroupField = "type" | "gtmTag";

/** 促销聚合结果 */
export type PromotionGroupResult<F extends PromotionGroupField> = Pick<
  Promotion,
  F
> & {
  count: number;
};

/** 促销列表查询参数 */
export type ListPromotionsQuery = Query<PromotionFilter>;
