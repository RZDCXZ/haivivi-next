import { db, type Prisma } from "@repo/db";

import type {
  ListWishlistQuery,
  WishlistFilter,
  WishlistInclude,
  WishlistReturn,
  WishlistsOptions,
} from "./types";

/**
 * 心愿单服务
 *
 * 仅做数据访问，入参校验由上层（Actions）负责。
 */

function buildWhereClause(filter: WishlistFilter): Prisma.WishlistWhereInput {
  const { search, createdAt } = filter;
  const createdAtRange = createdAt
    ? { gte: new Date(createdAt[0]), lte: new Date(createdAt[1]) }
    : undefined;

  return {
    ...(search && {
      OR: [
        { name: { contains: search, mode: "insensitive" as const } },
        { animation: { contains: search, mode: "insensitive" as const } },
      ],
    }),
    ...(createdAtRange && {
      createdAt: createdAtRange,
    }),
  };
}

const includeKeys = ["user"] as const;

function buildInclude(
  include?: WishlistInclude
): Prisma.WishlistInclude | undefined {
  const prismaInclude: Prisma.WishlistInclude = {};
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
 * 分页查询心愿单列表
 *
 * @param query - 分页 + 筛选条件
 * @param options - 可选，include 关联
 */
export async function listWishlists<
  I extends WishlistInclude | undefined = undefined,
>(
  query: ListWishlistQuery = {},
  options: WishlistsOptions<I> = {} as WishlistsOptions<I>
): Promise<WishlistReturn<I>[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  const rows = await db.wishlist.findMany({
    where: buildWhereClause(filter),
    include: buildInclude(options.include),
    orderBy: [{ createdAt: "desc" }, { id: "asc" }],
    skip,
    take: size,
  });

  return rows as WishlistReturn<I>[];
}

/**
 * 统计心愿单总数
 */
export function countWishlists(filter: WishlistFilter = {}): Promise<number> {
  return db.wishlist.count({
    where: buildWhereClause(filter),
  });
}

/**
 * 按 ID 查询单条心愿单
 */
export async function getWishlist<
  I extends WishlistInclude | undefined = undefined,
>(
  id: string,
  options: WishlistsOptions<I> = {} as WishlistsOptions<I>
): Promise<WishlistReturn<I> | null> {
  const row = await db.wishlist.findUnique({
    where: { id },
    include: buildInclude(options.include),
  });

  return (row as WishlistReturn<I>) ?? null;
}
