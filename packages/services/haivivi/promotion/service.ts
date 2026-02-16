import { db } from "@repo/db";

import type {
  ListPromotionsQuery,
  Promotion,
  PromotionFilter,
  PromotionGroupField,
  PromotionGroupResult,
} from "./types";

/**
 * Promotion 服务函数
 *
 * 服务层只负责数据库操作，输入验证由业务层（Actions）处理
 */

const buildWhereClause = ({ q, type, gtmTag }: PromotionFilter) => ({
  ...(q && {
    name: { contains: q, mode: "insensitive" as const },
  }),
  ...(type && (Array.isArray(type) ? { type: { in: type } } : { type })),
  ...(gtmTag &&
    (Array.isArray(gtmTag) ? { gtmTag: { in: gtmTag } } : { gtmTag })),
});

/** 获取促销列表 */
export async function listPromotions(
  query: ListPromotionsQuery = {}
): Promise<Promotion[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  return await db.promotion.findMany({
    where: buildWhereClause(filter),
    include: {
      figurine: { select: { id: true, name: true, avatar: true } },
    },
    orderBy: [{ createdAt: "desc" }, { id: "asc" }],
    skip,
    take: size,
  });
}

/** 获取促销列表总数 */
export async function countPromotions(
  filter: PromotionFilter = {}
): Promise<number> {
  return await db.promotion.count({
    where: buildWhereClause(filter),
  });
}

/** 促销聚合查询（供 countFacets 使用） */
export async function groupPromotions<G extends PromotionGroupField>(
  group: [G, ...G[]],
  filter: PromotionFilter = {}
): Promise<PromotionGroupResult<G>[]> {
  const where = buildWhereClause(filter);
  // 宽化泛型 F[] → PromotionGroupField[] 以适配 Prisma groupBy 的重载推断
  const by = group as PromotionGroupField[];
  const results = await db.promotion.groupBy({ by, where, _count: true });

  return results.map((r) => {
    const item: Record<string, unknown> = { count: r._count };
    for (const field of group) {
      item[field] = r[field];
    }
    return item as PromotionGroupResult<G>;
  });
}
