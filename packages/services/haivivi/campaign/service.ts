import { type CampaignType, db, type GtmTag } from "@repo/db";

import type {
  Campaign,
  CampaignFilter,
  CampaignGroupField,
  CampaignGroupResult,
  ListCampaignsQuery,
} from "./types";

/**
 * Campaign 服务函数
 *
 * 服务层只负责数据库操作，输入验证由业务层（Actions）处理
 */

const buildWhereClause = ({ q, type, gtmTag }: CampaignFilter) => ({
  ...(q && {
    name: { contains: q, mode: "insensitive" as const },
  }),
  ...(type &&
    (Array.isArray(type)
      ? { type: { in: type as CampaignType[] } }
      : { type: type as CampaignType })),
  ...(gtmTag &&
    (Array.isArray(gtmTag)
      ? { gtmTag: { in: gtmTag as GtmTag[] } }
      : { gtmTag: gtmTag as GtmTag })),
});

/** 获取促销列表 */
export async function listCampaigns(
  query: ListCampaignsQuery = {}
): Promise<Campaign[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  const rows = await db.campaign.findMany({
    where: buildWhereClause(filter),
    include: {
      figurine: { select: { id: true, name: true, avatar: true } },
    },
    orderBy: [{ createdAt: "desc" }, { id: "asc" }],
    skip,
    take: size,
  });
  return rows as Campaign[];
}

/** 获取全部促销（不分页） */
export async function listAllCampaigns(
  filter: CampaignFilter = {}
): Promise<Campaign[]> {
  const rows = await db.campaign.findMany({
    where: buildWhereClause(filter),
    include: {
      figurine: { select: { id: true, name: true, avatar: true } },
    },
    orderBy: [{ createdAt: "desc" }, { id: "asc" }],
  });
  return rows as Campaign[];
}

/** 获取促销列表总数 */
export async function countCampaigns(
  filter: CampaignFilter = {}
): Promise<number> {
  return await db.campaign.count({
    where: buildWhereClause(filter),
  });
}

/** 促销聚合查询（供 countFacets 使用） */
export async function groupCampaigns<G extends CampaignGroupField>(
  group: [G, ...G[]],
  filter: CampaignFilter = {}
): Promise<CampaignGroupResult<G>[]> {
  const where = buildWhereClause(filter);
  const by = group as CampaignGroupField[];
  const results = await db.campaign.groupBy({ by, where, _count: true });

  return results.map((r) => {
    const item: Record<string, unknown> = { count: r._count };
    for (const field of group) {
      item[field] = r[field];
    }
    return item as CampaignGroupResult<G>;
  });
}
