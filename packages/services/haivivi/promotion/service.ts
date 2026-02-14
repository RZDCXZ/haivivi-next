import { db, type Prisma } from "@repo/db";

import type { ListPromotionsQuery, Promotion, PromotionFilter } from "./types";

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
export async function groupPromotions(
  query: { group: [string] } & PromotionFilter
) {
  const { group, ...filter } = query;
  const field = group[0] as Prisma.PromotionScalarFieldEnum;
  const where = buildWhereClause(filter);

  const results = await db.promotion.groupBy({
    by: [field],
    where,
    _count: true,
  });

  return results.map((r) => ({
    [field]: r[field as keyof typeof r],
    count: r._count as number,
  }));
}
