import type {
  Character as PrismaCharacter,
  Figurine as PrismaFigurine,
} from "@repo/db";
import { db, type Prisma } from "@repo/db";

import { toCharacter } from "../character";
import type {
  CreateFigurineInput,
  Figurine,
  FigurineFilter,
  FigurineGroupField,
  FigurineGroupResult,
  FigurineIncludeOptions,
  ListFigurinesQuery,
  UpdateFigurineInput,
} from "./types";

/**
 * 小塑像服务
 *
 * CRUD 与分页列表，仅做数据访问，入参校验由上层（Actions）负责。
 */

/**
 * Prisma 行数据 → 服务层 Figurine
 *
 * 若 row 带 character（include 了角色）则自动填入。
 *
 * @param row - Prisma 返回行，可含 character（include 时）
 * @returns 服务层 Figurine
 */
function toFigurine(
  row: PrismaFigurine & { character?: PrismaCharacter | null }
): Figurine {
  return {
    id: row.id,
    name: row.name,
    characterId: row.characterId,
    ...("character" in row &&
      row.character !== null &&
      row.character !== undefined && {
        character: toCharacter(row.character),
      }),
    isBuiltin: row.isBuiltin,
    figure: row.figure,
    cover: row.cover,
    avatar: row.avatar,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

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

/**
 * FigurineFilter → Prisma where
 *
 * q 转 name 模糊匹配，characterId 支持单值或数组（in）。
 */
function buildWhereClause(filter: FigurineFilter): Prisma.FigurineWhereInput {
  const { q, characterId, ...rest } = filter;
  return {
    ...rest,
    ...(q && { name: { contains: q, mode: "insensitive" as const } }),
    ...(characterId !== undefined &&
      characterId !== "" &&
      characterIdClause(characterId)),
  };
}

/**
 * 分页查询小塑像列表
 *
 * 支持关键词、isBuiltin、characterId 筛选，按创建时间倒序。
 *
 * @param query - 分页（page, size）与筛选条件，默认 page=0, size=10
 * @param options - includeCharacter 为 true 时每条携带关联角色
 * @returns 当前页的小塑像列表
 */
export async function listFigurines(
  query: ListFigurinesQuery = {},
  options?: FigurineIncludeOptions
): Promise<Figurine[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;
  const includeCharacter = options?.includeCharacter === true;

  const rows = await db.figurine.findMany({
    where: buildWhereClause(filter),
    orderBy: { createdAt: "desc" },
    skip,
    take: size,
    ...(includeCharacter && { include: { character: true } }),
  });

  return rows.map(toFigurine);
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
 * 按传入的 group 字段分组统计条数
 */
export async function groupFigurines<G extends FigurineGroupField>(
  group: [G, ...G[]],
  filter: FigurineFilter = {}
): Promise<FigurineGroupResult<G>[]> {
  const where = buildWhereClause(filter);
  // 宽化泛型以适配 Prisma groupBy 的重载推断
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
 * 可选携带关联角色（includeCharacter）。
 *
 * @param id - 小塑像主键
 * @param options - includeCharacter 为 true 时携带关联角色
 * @returns 小塑像，不存在时为 null
 */
export async function getFigurine(
  id: string,
  options?: FigurineIncludeOptions
): Promise<Figurine | null> {
  const includeCharacter = options?.includeCharacter === true;
  const row = await db.figurine.findUnique({
    where: { id },
    ...(includeCharacter && { include: { character: true } }),
  });

  if (!row) {
    return null;
  }
  return toFigurine(row);
}

/**
 * 创建小塑像
 *
 * 必填 name、characterId、isBuiltin；可选 figure、cover、avatar。
 *
 * @param data - 创建所需字段
 * @returns 创建后的完整记录（含 id、createdAt、updatedAt）
 */
export async function createFigurine(
  data: CreateFigurineInput
): Promise<Figurine> {
  const row = await db.figurine.create({ data });

  return toFigurine(row);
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
export async function updateFigurine(
  id: string,
  data: UpdateFigurineInput
): Promise<Figurine> {
  const row = await db.figurine.update({
    where: { id },
    data,
  });

  return toFigurine(row);
}

/**
 * 按 ID 删除小塑像
 *
 * 返回被删除前的记录（用于审计或回显）。
 *
 * @param id - 小塑像主键
 * @returns 被删除前的记录
 */
export async function deleteFigurine(id: string): Promise<Figurine> {
  const row = await db.figurine.delete({
    where: { id },
  });

  return toFigurine(row);
}
