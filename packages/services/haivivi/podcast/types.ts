import type { Character, Podcast } from "@repo/db";

import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * Podcast 播客 - Prisma re-exports
 * -----------------------------------------------------------------------------------------------*/

export type { Podcast };

/**
 * 创建播客入参
 *
 * 不含 id、createdAt、updatedAt。
 */
export type CreatePodcastInput = Omit<
  Podcast,
  "id" | "createdAt" | "updatedAt"
>;

/**
 * 更新播客入参
 *
 * 字段均可选。
 */
export type UpdatePodcastInput = Partial<CreatePodcastInput>;

/**
 * 列表/统计筛选条件
 *
 * 用于 listPodcasts、countPodcasts 的 where。
 */
export type PodcastFilter = {
  /** 按标题/简介模糊搜索 */
  q?: string;
  /** 是否上架 */
  isPublished?: boolean;
  /** 关联角色 ID（支持单个或数组） */
  characters?: string | string[];
};

/* -------------------------------------------------------------------------------------------------
 * Podcast 播客 - 动态 Include
 * -----------------------------------------------------------------------------------------------*/

/** 播客可包含的关联 */
export type PodcastInclude = {
  characters?: boolean;
};

/** 播客关联实体映射 */
export type PodcastRelations = {
  characters: Character[];
};

/** 根据 PodcastInclude 提取关联字段 */
type PickRelations<I extends PodcastInclude | undefined> =
  I extends PodcastInclude
    ? {
        [K in keyof PodcastRelations as I[K & keyof I] extends true
          ? K
          : never]: PodcastRelations[K];
      }
    : unknown;

/** 根据 include 推断播客返回类型 */
export type PodcastReturn<I extends PodcastInclude | undefined = undefined> =
  Podcast & PickRelations<I>;

/** listPodcasts / getPodcast 共用的 options */
export type PodcastsOptions<I extends PodcastInclude | undefined = undefined> =
  {
    include?: I;
  };

/* -------------------------------------------------------------------------------------------------
 * Podcast 播客 - 聚合
 * -----------------------------------------------------------------------------------------------*/

/** 播客可聚合字段 */
export type PodcastGroupField = "isPublished" | "characters";

/** 聚合字段值类型映射（characters 经 JOIN 展开后为单个 character ID） */
type PodcastGroupFieldType = {
  isPublished: boolean;
  characters: string;
};

/** 播客聚合结果 */
export type PodcastGroupResult<F extends PodcastGroupField> = {
  [K in F]: PodcastGroupFieldType[K];
} & {
  count: number;
};

/**
 * 列表查询参数
 *
 * 分页（Query） + PodcastFilter。
 */
export type ListPodcastsQuery = Query<PodcastFilter>;
