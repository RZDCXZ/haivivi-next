import { db, type Prisma } from "@repo/db";

import type {
  CreateVoiceInput,
  ListVoicesQuery,
  UpdateVoiceInput,
  Voice,
  VoiceFilter,
  VoiceInclude,
  VoiceReturn,
  VoicesOptions,
} from "./types";

/**
 * 声音服务
 *
 * CRUD 与分页列表，仅做数据访问，入参校验由上层（Actions）负责。
 */

function normalizeCharacterIds(characterId: VoiceFilter["characterId"]) {
  if (!characterId) {
    return;
  }
  return Array.isArray(characterId) ? characterId : [characterId];
}

function buildWhereClause(filter: VoiceFilter): Prisma.VoiceWhereInput {
  const { q, characterId, published } = filter;
  const ids = normalizeCharacterIds(characterId);
  return {
    ...(published !== undefined && { published }),
    ...(ids?.length ? { characterId: { in: ids } } : null),
    ...(q ? { name: { contains: q, mode: "insensitive" as const } } : null),
  };
}

const includeKeys = ["character", "ttsModel"] as const;

function buildInclude(include?: VoiceInclude): Prisma.VoiceInclude | undefined {
  const prismaInclude: Prisma.VoiceInclude = {};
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
 * 分页查询声音列表
 *
 * 支持名称关键词筛选，按 displayOrder / createdAt 排序。
 * 通过 options.include 动态加载关联。
 *
 * @param query - 分页（page, size）与筛选条件，默认 page=0, size=10
 * @param options - 可选，include 关联
 * @returns 当前页的声音列表
 */
export async function listVoices<
  I extends VoiceInclude | undefined = undefined,
>(
  query: ListVoicesQuery = {},
  options: VoicesOptions<I> = {} as VoicesOptions<I>
): Promise<VoiceReturn<I>[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  const rows = await db.voice.findMany({
    where: buildWhereClause(filter),
    include: buildInclude(options.include),
    orderBy: [{ displayOrder: "desc" }, { createdAt: "desc" }, { id: "asc" }],
    skip,
    take: size,
  });

  return rows as VoiceReturn<I>[];
}

/**
 * 统计声音总数
 *
 * 符合筛选条件的记录数，用于分页总条数。
 *
 * @param filter - 与 listVoices 相同的筛选条件（不含 page/size）
 * @returns 总记录数
 */
export async function countVoices(filter: VoiceFilter = {}): Promise<number> {
  return await db.voice.count({
    where: buildWhereClause(filter),
  });
}

/**
 * 按 ID 查询单个声音
 *
 * @param id - 声音主键
 * @param options - 可选，include 关联
 * @returns 声音，不存在时为 null
 */
export async function getVoice<I extends VoiceInclude | undefined = undefined>(
  id: string,
  options: VoicesOptions<I> = {} as VoicesOptions<I>
): Promise<VoiceReturn<I> | null> {
  const row = await db.voice.findUnique({
    where: { id },
    include: buildInclude(options.include),
  });

  return (row as VoiceReturn<I>) ?? null;
}

/**
 * 创建声音
 *
 * @param data - 创建所需字段
 * @returns 创建后的完整记录
 */
export function createVoice(data: CreateVoiceInput): Promise<Voice> {
  return db.voice.create({ data });
}

/**
 * 更新声音
 *
 * @param id - 声音主键
 * @param data - 待更新字段（部分即可）
 * @returns 更新后的完整记录
 */
export function updateVoice(
  id: string,
  data: UpdateVoiceInput
): Promise<Voice> {
  return db.voice.update({
    where: { id },
    data,
  });
}

/**
 * 删除声音
 *
 * @param id - 声音主键
 * @returns 被删除前的记录
 */
export function deleteVoice(id: string): Promise<Voice> {
  return db.voice.delete({ where: { id } });
}

/**
 * 获取 facets 统计数据（用于筛选器）
 *
 * - published：按 filter（含角色）统计，随角色筛选变化
 * - character：按 characterFilter 统计，不传则用 filter；通常传 { q, published } 使角色选项不随角色筛选变化
 */
export async function getVoiceFacets(
  filter: VoiceFilter = {},
  options?: { characterFilter?: VoiceFilter }
): Promise<{
  published: Map<boolean, number>;
  character: Map<string, number>;
}> {
  const where = buildWhereClause(filter);
  const characterWhere = buildWhereClause(options?.characterFilter ?? filter);

  const [voicesForPublished, voicesForCharacter] = await Promise.all([
    db.voice.findMany({
      where,
      select: { published: true },
    }),
    db.voice.findMany({
      where: characterWhere,
      select: { characterId: true },
    }),
  ]);

  const publishedMap = new Map<boolean, number>();
  for (const voice of voicesForPublished) {
    const count = publishedMap.get(voice.published) || 0;
    publishedMap.set(voice.published, count + 1);
  }

  const characterMap = new Map<string, number>();
  for (const voice of voicesForCharacter) {
    if (voice.characterId) {
      const count = characterMap.get(voice.characterId) || 0;
      characterMap.set(voice.characterId, count + 1);
    }
  }

  return {
    published: publishedMap,
    character: characterMap,
  };
}

/** 获取角色列表（用于筛选选项等） */
export async function listCharactersForFacet(): Promise<
  { id: string; name: string; isPublished: boolean }[]
> {
  return await db.character.findMany({
    select: { id: true, name: true, isPublished: true },
    orderBy: { name: "asc" },
  });
}
