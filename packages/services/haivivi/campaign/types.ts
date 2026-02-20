import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * Campaign 促销
 * -----------------------------------------------------------------------------------------------*/

/** 小塑像简要信息（关联在 Campaign 中） */
export type FigurineInfo = {
  id: string;
  name: string;
  avatar: string | null;
};

/** 促销（Campaign） */
export type Campaign = {
  id: string;
  name: string; // 促销名称
  type: string; // MEMBERSHIP_DURATION | FIGURINE
  figurineId: string | null; // 关联小塑像 ID
  quantity: number; // 资源数量
  gtmTag: string | null; // ORDINARY | FOUNDER | PIONEER
  figurine: FigurineInfo | null; // 关联的小塑像信息
  createdAt: Date;
  updatedAt: Date;
};

/** 促销筛选条件 */
export type CampaignFilter = {
  q?: string; // 搜索关键词（名称模糊搜索）
  type?: string | string[]; // 类型匹配（支持多选）
  gtmTag?: string | string[]; // GTM 标签匹配（支持多选）
};

/** 促销可聚合字段 */
export type CampaignGroupField = "type" | "gtmTag";

/** 促销聚合结果 */
export type CampaignGroupResult<F extends CampaignGroupField> = Pick<
  Campaign,
  F
> & {
  count: number;
};

/** 促销列表查询参数 */
export type ListCampaignsQuery = Query<CampaignFilter>;
