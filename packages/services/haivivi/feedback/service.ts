import { db, type Prisma } from "@repo/db";

import type {
  FeedbackFilter,
  FeedbackInclude,
  FeedbackReturn,
  FeedbacksOptions,
  ListFeedbackQuery,
} from "./types";

/**
 * 不良信息反馈服务
 *
 * 仅做数据访问，入参校验由上层（Actions）负责。
 */

function buildWhereClause(filter: FeedbackFilter): Prisma.FeedbackWhereInput {
  const { search, createdAt } = filter;
  const createdAtRange = createdAt
    ? { gte: new Date(createdAt[0]), lte: new Date(createdAt[1]) }
    : undefined;

  return {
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
}

const includeKeys = ["user"] as const;

function buildInclude(
  include?: FeedbackInclude
): Prisma.FeedbackInclude | undefined {
  const prismaInclude: Prisma.FeedbackInclude = {};
  let hasAny = false;

  if (include) {
    for (const key of includeKeys) {
      if (include[key]) {
        prismaInclude[key] = true;
        hasAny = true;
      }
    }
  }

  return hasAny ? prismaInclude : undefined;
}

/**
 * 分页查询反馈列表
 *
 * @param query - 分页 + 筛选条件
 * @param options - 可选，include 关联
 */
export async function listFeedbacks<
  I extends FeedbackInclude | undefined = undefined,
>(
  query: ListFeedbackQuery = {},
  options: FeedbacksOptions<I> = {} as FeedbacksOptions<I>
): Promise<FeedbackReturn<I>[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  const rows = await db.feedback.findMany({
    where: buildWhereClause(filter),
    include: buildInclude(options.include),
    orderBy: [{ createdAt: "desc" }, { id: "asc" }],
    skip,
    take: size,
  });

  return rows as FeedbackReturn<I>[];
}

/**
 * 统计反馈总数
 */
export function countFeedbacks(filter: FeedbackFilter = {}): Promise<number> {
  return db.feedback.count({
    where: buildWhereClause(filter),
  });
}

/**
 * 按 ID 查询单条反馈
 */
export async function getFeedback<
  I extends FeedbackInclude | undefined = undefined,
>(
  id: string,
  options: FeedbacksOptions<I> = {} as FeedbacksOptions<I>
): Promise<FeedbackReturn<I> | null> {
  const row = await db.feedback.findUnique({
    where: { id },
    include: buildInclude(options.include),
  });

  return (row as FeedbackReturn<I>) ?? null;
}
