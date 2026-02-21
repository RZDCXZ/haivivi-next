import type { User } from "../../auth/types";
import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * feedback 不良信息反馈
 * -----------------------------------------------------------------------------------------------*/

export type Feedback = {
  id: string;
  content: string; // 反馈内容
  userId: string; // 用户 ID
  phone: string; // 手机号
  email?: string; // 邮箱
  createdAt: Date;
  updatedAt: Date;
};

/** Feedback 可包含的关联 */
export type FeedbackInclude = {
  user?: boolean;
};

/** 根据 include 参数推断 Feedback 返回类型 */
export type FeedbackWithIncludes<
  I extends FeedbackInclude | undefined = undefined,
> = I extends { user: true } ? Feedback & { user: User } : Feedback;

export type FeedbackFilter = {
  search?: string; // 搜索关键词
  createdAt?: [string, string]; // [startDate, endDate] ISO string
};

/** 不良信息反馈列表查询参数 */
export type ListFeedbackQuery<
  I extends FeedbackInclude | undefined = undefined,
> = Query<FeedbackFilter> & { include?: I };
