import { db } from "@repo/db";

import type { ListWishlistQuery, WishlistFilter, WishlistItem } from "./types";

/**
 * Wishlist（心愿单）服务函数
 *
 * 服务层只负责数据库操作，输入验证由业务层（Actions）处理
 */

const buildWhereClause = ({ search, createdAt, ...rest }: WishlistFilter) => {
  const createdAtRange = createdAt
    ? { gte: new Date(createdAt[0]), lte: new Date(createdAt[1]) }
    : undefined;

  return {
    ...rest,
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
};

/** 获取心愿单列表 */
export async function listWishlists(
  query: ListWishlistQuery = {}
): Promise<WishlistItem[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  const items = await db.wishlist.findMany({
    where: buildWhereClause(filter),
    include: { user: true },
    orderBy: [{ createdAt: "desc" }, { id: "asc" }],
    skip,
    take: size,
  });

  return items;
}

/** 获取心愿单列表总数 */
export async function countWishlists(
  filter: WishlistFilter = {}
): Promise<number> {
  return await db.wishlist.count({
    where: buildWhereClause(filter),
  });
}

/** 获取单条心愿单 */
export async function getWishlist(id: string): Promise<WishlistItem | null> {
  const item = await db.wishlist.findUnique({
    where: { id },
  });

  return item;
}
