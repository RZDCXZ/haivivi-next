import type { Campaign, Figurine } from "@repo/db";

import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * Campaign 促销 - Prisma re-exports
 * -----------------------------------------------------------------------------------------------*/

export type { Campaign };

/**
 * 列表/统计筛选条件
 */
export type CampaignFilter = {
  /** 搜索关键词（名称模糊搜索） */
  q?: string;
  /** 类型匹配（支持多选） */
  type?: string | string[];
  /** GTM 标签匹配（支持多选） */
  gtmTag?: string | string[];
};

/* -------------------------------------------------------------------------------------------------
 * Campaign 促销 - 动态 Include
 * -----------------------------------------------------------------------------------------------*/

/** 促销可包含的关联 */
export type CampaignInclude = {
  figurine?: boolean;
};

/** 促销关联实体映射（figurine 为可选外键，可能为 null） */
export type CampaignRelations = {
  figurine: Figurine | null;
};

/** 根据 CampaignInclude 提取关联字段 */
type PickRelations<I extends CampaignInclude | undefined> =
  I extends CampaignInclude
    ? {
        [K in keyof CampaignRelations as I[K & keyof I] extends true
          ? K
          : never]: CampaignRelations[K];
      }
    : unknown;

/** 根据 include 推断促销返回类型 */
export type CampaignReturn<I extends CampaignInclude | undefined = undefined> =
  Campaign & PickRelations<I>;

/** listCampaigns 共用的 options */
export type CampaignsOptions<
  I extends CampaignInclude | undefined = undefined,
> = {
  include?: I;
};

/* -------------------------------------------------------------------------------------------------
 * Campaign 促销 - 聚合
 * -----------------------------------------------------------------------------------------------*/

/** 促销可聚合字段 */
export type CampaignGroupField = "type" | "gtmTag";

/** 促销聚合结果 */
export type CampaignGroupResult<F extends CampaignGroupField> = Pick<
  Campaign,
  F
> & {
  count: number;
};

/**
 * 列表查询参数
 *
 * 分页（Query） + CampaignFilter。
 */
export type ListCampaignsQuery = Query<CampaignFilter>;
