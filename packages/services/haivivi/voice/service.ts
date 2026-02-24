import { db } from "@repo/db";

import type {
  CreateVoiceInput,
  ListVoicesQuery,
  UpdateVoiceInput,
  Voice,
  VoiceFilter,
} from "./types";

/**
 * Voice 服务函数
 *
 * 服务层只负责数据库操作，输入验证由业务层（Actions）处理
 */

function normalizeCharacterIds(characterId: VoiceFilter["characterId"]) {
  if (!characterId) {
    return;
  }
  return Array.isArray(characterId) ? characterId : [characterId];
}

const buildWhereClause = ({ q, characterId, ...rest }: VoiceFilter) => {
  const ids = normalizeCharacterIds(characterId);
  return {
    ...rest,
    ...(ids?.length ? { characterId: { in: ids } } : null),
    ...(q ? { name: { contains: q, mode: "insensitive" as const } } : null),
  };
};

const voiceInclude = {
  character: { select: { id: true, name: true, isPublished: true } },
  ttsModel: true,
} as const;

/** 获取声音列表 */
export async function listVoices(
  query: ListVoicesQuery = {}
): Promise<Voice[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  const rows = await db.voice.findMany({
    where: buildWhereClause(filter),
    orderBy: [{ displayOrder: "desc" }, { createdAt: "desc" }, { id: "asc" }],
    skip,
    take: size,
    include: voiceInclude,
  });
  return rows as unknown as Voice[];
}

/** 获取声音列表总数 */
export async function countVoices(filter: VoiceFilter = {}): Promise<number> {
  return await db.voice.count({
    where: buildWhereClause(filter),
  });
}

/** 获取单个声音 */
export async function getVoice(id: string): Promise<Voice | null> {
  const row = await db.voice.findUnique({
    where: { id },
    include: voiceInclude,
  });
  return row as unknown as Voice | null;
}

/** 创建声音 */
export async function createVoice(data: CreateVoiceInput): Promise<Voice> {
  const row = await db.voice.create({
    data: data as Parameters<typeof db.voice.create>[0]["data"],
  });
  return row as unknown as Voice;
}

/** 更新声音 */
export async function updateVoice(
  id: string,
  data: UpdateVoiceInput
): Promise<Voice> {
  const row = await db.voice.update({
    where: { id },
    data: data as Parameters<typeof db.voice.update>[0]["data"],
  });
  return row as unknown as Voice;
}

/** 删除声音 */
export async function deleteVoice(id: string): Promise<Voice> {
  const row = await db.voice.delete({ where: { id } });
  return row as unknown as Voice;
}

/** 获取 facets 统计数据（用于筛选器）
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
