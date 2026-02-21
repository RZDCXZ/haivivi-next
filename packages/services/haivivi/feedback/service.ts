import { db } from "@repo/db";

import type {
  Feedback,
  FeedbackFilter,
  FeedbackInclude,
  FeedbackWithIncludes,
  ListFeedbackQuery,
} from "./types";

/**
 * Feedback（不良信息反馈）服务函数
 *
 * 服务层只负责数据库操作，输入验证由业务层（Actions）处理
 */

const buildWhereClause = ({ search, createdAt, ...rest }: FeedbackFilter) => {
  const createdAtRange = createdAt
    ? { gte: new Date(createdAt[0]), lte: new Date(createdAt[1]) }
    : undefined;

  return {
    ...rest,
    ...(search && {
      OR: [
        { content: { contains: search, mode: "insensitive" as const } },
        { phone: { contains: search, mode: "insensitive" as const } },
      ],
    }),
    ...(createdAtRange && {
      createdAt: createdAtRange,
    }),
  };
};

/** 获取不良信息反馈列表 */
export async function listFeedbacks<
  I extends FeedbackInclude | undefined = undefined,
>(
  query: ListFeedbackQuery<I> = {} as ListFeedbackQuery<I>
): Promise<FeedbackWithIncludes<I>[]> {
  const { page = 0, size = 10, include, ...filter } = query;
  const skip = page * size;

  // 使用 Prisma 的 include 功能直接查询关联数据
  const items = await db.feedback.findMany({
    where: buildWhereClause(filter as FeedbackFilter),
    orderBy: [{ createdAt: "desc" }, { id: "asc" }],
    skip,
    take: size,
    include: include?.user ? { user: true } : undefined,
  });

  return items as FeedbackWithIncludes<I>[];
}

/** 获取不良信息反馈列表总数 */
export async function countFeedbacks(
  filter: FeedbackFilter = {}
): Promise<number> {
  return await db.feedback.count({
    where: buildWhereClause(filter),
  });
}

/** 获取单条不良信息反馈 */
export async function getFeedback(id: string): Promise<Feedback | null> {
  const item = await db.feedback.findUnique({
    where: { id },
  });

  return item ? { ...item, email: item.email ?? undefined } : null;
}
