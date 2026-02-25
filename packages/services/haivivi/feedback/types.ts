import type { Feedback, User } from "@repo/db";

import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * Feedback 不良信息反馈 - Prisma re-exports
 * -----------------------------------------------------------------------------------------------*/

export type { Feedback };

/**
 * 列表/统计筛选条件
 */
export type FeedbackFilter = {
  /** 搜索关键词（内容/手机号） */
  search?: string;
  /** [startDate, endDate] ISO string */
  createdAt?: [string, string];
};

/* -------------------------------------------------------------------------------------------------
 * Feedback 不良信息反馈 - 动态 Include
 * -----------------------------------------------------------------------------------------------*/

/** 反馈可包含的关联 */
export type FeedbackInclude = {
  user?: boolean;
};

/** 反馈关联实体映射 */
export type FeedbackRelations = {
  user: User;
};

/** 根据 FeedbackInclude 提取关联字段 */
type PickRelations<I extends FeedbackInclude | undefined> =
  I extends FeedbackInclude
    ? {
        [K in keyof FeedbackRelations as I[K & keyof I] extends true
          ? K
          : never]: FeedbackRelations[K];
      }
    : unknown;

/** 根据 include 推断反馈返回类型 */
export type FeedbackReturn<I extends FeedbackInclude | undefined = undefined> =
  Feedback & PickRelations<I>;

/** listFeedbacks / getFeedback 共用的 options */
export type FeedbacksOptions<
  I extends FeedbackInclude | undefined = undefined,
> = {
  include?: I;
};

/**
 * 列表查询参数
 *
 * 分页（Query） + FeedbackFilter。
 */
export type ListFeedbackQuery = Query<FeedbackFilter>;
