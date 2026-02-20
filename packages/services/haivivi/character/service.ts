import type { Character as PrismaCharacter } from "@repo/db";
import { db, type Prisma } from "@repo/db";

import type {
  Character,
  CharacterFilter,
  CreateCharacterInput,
  ListCharactersQuery,
  UpdateCharacterInput,
} from "./types";

/**
 * 角色服务
 *
 * CRUD 与分页列表，仅做数据访问，入参校验由上层（Actions）负责。
 */

/**
 * Prisma 行数据 → 服务层 Character
 *
 * @param row - Prisma 返回行
 * @returns 服务层 Character
 */
export function toCharacter(row: PrismaCharacter): Character {
  return {
    id: row.id,
    name: row.name,
    type: row.type,
    isBuiltin: row.isBuiltin,
    isPublished: row.isPublished,
    gender: row.gender,
    age: row.age ?? null,
    customAge: row.customAge ?? null,
    intro: row.intro,
    story: row.story ?? null,
    avatar: row.avatar,
    advertiseAvatar: row.advertiseAvatar ?? null,
    portrait: row.portrait ?? null,
    background: row.background ?? null,
    isLayoutLarge: row.isLayoutLarge,
    bgColor: row.bgColor ?? null,
    keywords: row.keywords ?? null,
    prompt: row.prompt,
    designerName: row.designerName,
    designerAvatar: row.designerAvatar,
    animatorName: row.animatorName,
    animatorAvatar: row.animatorAvatar,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

/**
 * CharacterFilter → Prisma where
 *
 * q 转 name 模糊匹配。
 */
function buildWhereClause(filter: CharacterFilter): Prisma.CharacterWhereInput {
  const { q, ...rest } = filter;
  return {
    ...rest,
    ...(q && { name: { contains: q, mode: "insensitive" as const } }),
  };
}

/**
 * 查询全部角色（不分页）
 *
 * 用于下拉、筛选等需要完整列表的场景。
 */
export async function listAllCharacters(): Promise<Character[]> {
  const rows = await db.character.findMany({
    orderBy: { name: "asc" },
  });
  return rows.map(toCharacter);
}

/**
 * 分页查询角色列表
 *
 * 支持名称关键词筛选，按创建时间倒序。
 *
 * @param query - 分页（page, size）与筛选条件，默认 page=0, size=10
 * @returns 当前页的角色列表
 */
export async function listCharacters(
  query: ListCharactersQuery = {}
): Promise<Character[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  const rows = await db.character.findMany({
    where: buildWhereClause(filter),
    orderBy: { createdAt: "desc" },
    skip,
    take: size,
  });

  return rows.map(toCharacter);
}

/**
 * 统计角色总数
 *
 * 符合筛选条件的记录数，用于分页总条数。
 *
 * @param filter - 与 listCharacters 相同的筛选条件（不含 page/size）
 * @returns 总记录数
 */
export async function countCharacters(
  filter: CharacterFilter = {}
): Promise<number> {
  return await db.character.count({
    where: buildWhereClause(filter),
  });
}

/**
 * 按 ID 查询单个角色
 *
 * @param id - 角色主键
 * @returns 角色，不存在时为 null
 */
export async function getCharacter(id: string): Promise<Character | null> {
  const row = await db.character.findUnique({
    where: { id },
  });

  if (!row) {
    return null;
  }
  return toCharacter(row);
}

/**
 * 创建角色
 *
 * @param data - 创建所需字段（必填：name、intro、avatar、prompt、designerName、designerAvatar、animatorName、animatorAvatar）
 * @returns 创建后的完整记录
 */
export async function createCharacter(
  data: CreateCharacterInput
): Promise<Character> {
  const row = await db.character.create({ data });
  return toCharacter(row);
}

/**
 * 按 ID 更新角色
 *
 * 仅更新传入的字段。
 *
 * @param id - 角色主键
 * @param data - 待更新字段（部分即可）
 * @returns 更新后的完整记录
 */
export async function updateCharacter(
  id: string,
  data: UpdateCharacterInput
): Promise<Character> {
  const row = await db.character.update({
    where: { id },
    data,
  });
  return toCharacter(row);
}

/**
 * 按 ID 删除角色
 *
 * 返回被删除前的记录（用于审计或回显）。
 *
 * @param id - 角色主键
 * @returns 被删除前的记录
 */
export async function deleteCharacter(id: string): Promise<Character> {
  const row = await db.character.delete({
    where: { id },
  });
  return toCharacter(row);
}
