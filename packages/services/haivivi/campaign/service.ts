import { type CampaignType, db, type GtmTag, type Prisma } from "@repo/db";

import type {
  CampaignFilter,
  CampaignGroupField,
  CampaignGroupResult,
  CampaignInclude,
  CampaignReturn,
  CampaignsOptions,
  ListCampaignsQuery,
} from "./types";

/**
 * 促销服务
 *
 * CRUD 与分页列表，仅做数据访问，入参校验由上层（Actions）负责。
 */

function buildWhereClause(filter: CampaignFilter): Prisma.CampaignWhereInput {
  const { q, type, gtmTag } = filter;
  return {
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
  };
}

const includeKeys = ["figurine"] as const;

function buildInclude(
  include?: CampaignInclude
): Prisma.CampaignInclude | undefined {
  const prismaInclude: Prisma.CampaignInclude = {};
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
 * 分页查询促销列表
 *
 * @param query - 分页 + 筛选条件
 * @param options - 可选，include 关联
 */
export async function listCampaigns<
  I extends CampaignInclude | undefined = undefined,
>(
  query: ListCampaignsQuery = {},
  options: CampaignsOptions<I> = {} as CampaignsOptions<I>
): Promise<CampaignReturn<I>[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  const rows = await db.campaign.findMany({
    where: buildWhereClause(filter),
    include: buildInclude(options.include),
    orderBy: [{ createdAt: "desc" }, { id: "asc" }],
    skip,
    take: size,
  });

  return rows as CampaignReturn<I>[];
}

/**
 * 获取全部促销（不分页）
 *
 * @param filter - 筛选条件
 * @param options - 可选，include 关联
 */
export async function listAllCampaigns<
  I extends CampaignInclude | undefined = undefined,
>(
  filter: CampaignFilter = {},
  options: CampaignsOptions<I> = {} as CampaignsOptions<I>
): Promise<CampaignReturn<I>[]> {
  const rows = await db.campaign.findMany({
    where: buildWhereClause(filter),
    include: buildInclude(options.include),
    orderBy: [{ createdAt: "desc" }, { id: "asc" }],
  });

  return rows as CampaignReturn<I>[];
}

/**
 * 统计促销总数
 */
export function countCampaigns(filter: CampaignFilter = {}): Promise<number> {
  return db.campaign.count({
    where: buildWhereClause(filter),
  });
}

/**
 * 促销聚合查询（供 countFacets 使用）
 */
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
