import { db, type Prisma } from "@repo/db";

import type {
  CreateFigurineInput,
  Figurine,
  FigurineCount,
  FigurineFilter,
  FigurineGroupField,
  FigurineGroupResult,
  FigurineInclude,
  FigurineReturn,
  FigurinesOptions,
  ListFigurinesQuery,
  UpdateFigurineInput,
} from "./types";

/**
 * 小塑像服务
 *
 * CRUD 与分页列表，仅做数据访问，入参校验由上层（Actions）负责。
 */

/**
 * FigurineFilter → Prisma where
 *
 * q 转 name 模糊匹配，characterId 支持单值或数组（in）。
 */
function characterIdClause(
  characterId: string | string[]
): Prisma.FigurineWhereInput | undefined {
  if (Array.isArray(characterId)) {
    return characterId.length > 0
      ? { characterId: { in: characterId } }
      : undefined;
  }
  return { characterId };
}

function buildWhereClause(filter: FigurineFilter): Prisma.FigurineWhereInput {
  const { q, characterId, isBuiltin } = filter;
  return {
    ...(q && { name: { contains: q, mode: "insensitive" as const } }),
    ...(isBuiltin !== undefined && { isBuiltin }),
    ...(characterId !== undefined &&
      characterId !== "" &&
      characterIdClause(characterId)),
  };
}

const includeKeys = ["character", "campaigns"] as const;
const countKeys = ["campaigns"] as const;

function buildInclude(
  include?: FigurineInclude,
  count?: FigurineCount
): Prisma.FigurineInclude | undefined {
  const prismaInclude: Prisma.FigurineInclude = {};
  let hasAny = false;

  if (include) {
    for (const key of includeKeys) {
      if (include[key]) {
        prismaInclude[key] = true;
        hasAny = true;
      }
    }
  }

  if (count) {
    const select: Record<string, boolean> = {};
    for (const key of countKeys) {
      if (count[key]) {
        select[key] = true;
        hasAny = true;
      }
    }
    if (Object.keys(select).length > 0) {
      prismaInclude._count = { select };
    }
  }

  return hasAny ? prismaInclude : undefined;
}

/**
 * 分页查询小塑像列表
 *
 * 支持关键词、isBuiltin、characterId 筛选，按创建时间倒序。
 * 通过 options.include / options.count 动态加载关联和计数。
 *
 * @param query - 分页（page, size）与筛选条件，默认 page=0, size=10
 * @param options - 可选，include 关联 / count 计数
 * @returns 当前页的小塑像列表
 */
export async function listFigurines<
  I extends FigurineInclude | undefined = undefined,
  C extends FigurineCount | undefined = undefined,
>(
  query: ListFigurinesQuery = {},
  options: FigurinesOptions<I, C> = {} as FigurinesOptions<I, C>
): Promise<FigurineReturn<I, C>[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  const rows = await db.figurine.findMany({
    where: buildWhereClause(filter),
    include: buildInclude(options.include, options.count),
    orderBy: { createdAt: "desc" },
    skip,
    take: size,
  });

  return rows as FigurineReturn<I, C>[];
}

/**
 * 统计小塑像总数
 *
 * 符合筛选条件的记录数，用于分页总条数。
 *
 * @param filter - 与 listFigurines 相同的筛选条件（不含 page/size）
 * @returns 总记录数
 */
export async function countFigurines(
  filter: FigurineFilter = {}
): Promise<number> {
  return await db.figurine.count({
    where: buildWhereClause(filter),
  });
}

/**
 * 小塑像聚合查询（供 countFacets 使用）
 *
 * 按传入的 group 字段分组统计条数。
 */
export async function groupFigurines<G extends FigurineGroupField>(
  group: [G, ...G[]],
  filter: FigurineFilter = {}
): Promise<FigurineGroupResult<G>[]> {
  const where = buildWhereClause(filter);
  const by = group as FigurineGroupField[];
  const results = await db.figurine.groupBy({
    by,
    where,
    _count: { id: true },
  });

  return results.map((r) => {
    const item: Record<string, unknown> = { count: r._count.id };
    for (const field of group) {
      item[field] = r[field];
    }
    return item as FigurineGroupResult<G>;
  });
}

/**
 * 按 ID 查询单个小塑像
 *
 * @param id - 小塑像主键
 * @param options - 可选，include 关联 / count 计数
 * @returns 小塑像，不存在时为 null
 */
export async function getFigurine<
  I extends FigurineInclude | undefined = undefined,
  C extends FigurineCount | undefined = undefined,
>(
  id: string,
  options: FigurinesOptions<I, C> = {} as FigurinesOptions<I, C>
): Promise<FigurineReturn<I, C> | null> {
  const row = await db.figurine.findUnique({
    where: { id },
    include: buildInclude(options.include, options.count),
  });

  return (row as FigurineReturn<I, C>) ?? null;
}

/**
 * 创建小塑像
 *
 * @param data - 创建所需字段（必填：name、characterId、isBuiltin）
 * @returns 创建后的完整记录
 */
export function createFigurine(data: CreateFigurineInput): Promise<Figurine> {
  return db.figurine.create({ data });
}

/**
 * 按 ID 更新小塑像
 *
 * 仅更新传入的字段。
 *
 * @param id - 小塑像主键
 * @param data - 待更新字段（部分即可）
 * @returns 更新后的完整记录
 */
export function updateFigurine(
  id: string,
  data: UpdateFigurineInput
): Promise<Figurine> {
  return db.figurine.update({
    where: { id },
    data,
  });
}

/**
 * 按 ID 删除小塑像
 *
 * 返回被删除前的记录（用于审计或回显）。
 *
 * @param id - 小塑像主键
 * @returns 被删除前的记录
 */
export function deleteFigurine(id: string): Promise<Figurine> {
  return db.figurine.delete({
    where: { id },
  });
}
