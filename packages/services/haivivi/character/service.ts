import { db, Prisma } from "@repo/db";

import type {
  Character,
  CharacterCount,
  CharacterFilter,
  CharacterGroupField,
  CharacterGroupResult,
  CharacterInclude,
  CharacterReturn,
  CharactersOptions,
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
 * CharacterFilter → Prisma where
 *
 * q 同时匹配 name/tags.name，支持类型和关系筛选。
 */
function buildWhereClause(filter: CharacterFilter): Prisma.CharacterWhereInput {
  const {
    q,
    type,
    isPublished,
    isBuiltin,
    chatTopicIds,
    albumIds,
    podcastIds,
  } = filter;
  const keyword = q?.trim();

  return {
    ...(keyword && {
      OR: [
        { name: { contains: keyword, mode: "insensitive" as const } },
        {
          tags: {
            some: {
              name: { contains: keyword, mode: "insensitive" as const },
            },
          },
        },
      ],
    }),
    ...(type && {
      type: Array.isArray(type) ? { in: type } : type,
    }),
    ...(isPublished !== undefined && { isPublished }),
    ...(isBuiltin !== undefined && { isBuiltin }),
    ...(chatTopicIds?.length && {
      chatTopics: { some: { id: { in: chatTopicIds } } },
    }),
    ...(albumIds?.length && {
      albums: { some: { id: { in: albumIds } } },
    }),
    ...(podcastIds?.length && {
      podcasts: { some: { id: { in: podcastIds } } },
    }),
  };
}

const includeKeys = [
  "tags",
  "voices",
  "figurines",
  "chatTopics",
  "albums",
  "podcasts",
  "productSeries",
  "triggers",
] as const;

const countKeys = [
  "figurines",
  "chatTopics",
  "albums",
  "podcasts",
  "productSeries",
  "triggers",
] as const;

function buildInclude(
  include?: CharacterInclude,
  count?: CharacterCount
): Prisma.CharacterInclude | undefined {
  const prismaInclude: Prisma.CharacterInclude = {};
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
 * 查询全部角色（不分页）
 *
 * 用于下拉、筛选等需要完整列表的场景。
 */
export function listAllCharacters(): Promise<Character[]> {
  return db.character.findMany({
    orderBy: { name: "asc" },
  });
}

/**
 * 分页查询角色列表
 *
 * 支持名称关键词筛选，按创建时间倒序。
 * 通过 options.include / options.count 动态加载关联和计数。
 *
 * @param query - 分页（page, size）与筛选条件，默认 page=0, size=10
 * @param options - 可选，include 关联 / count 计数
 * @returns 当前页的角色列表
 */
export async function listCharacters<
  I extends CharacterInclude | undefined = undefined,
  C extends CharacterCount | undefined = undefined,
>(
  query: ListCharactersQuery = {},
  options: CharactersOptions<I, C> = {} as CharactersOptions<I, C>
): Promise<CharacterReturn<I, C>[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  const rows = await db.character.findMany({
    where: buildWhereClause(filter),
    include: buildInclude(options.include, options.count),
    orderBy: { createdAt: "desc" },
    skip,
    take: size,
  });

  return rows as CharacterReturn<I, C>[];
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

/** 关联表 EXISTS 条件 */
function relationExistsCondition(
  joinTable: string,
  charCol: string,
  relCol: string,
  ids: string[]
): Prisma.Sql {
  return Prisma.sql`EXISTS (SELECT 1 FROM ${Prisma.raw(`"${joinTable}"`)} r WHERE r.${Prisma.raw(`"${charCol}"`)} = c."id" AND r.${Prisma.raw(`"${relCol}"`)} = ANY(${ids}))`;
}

/**
 * 角色聚合查询（供 countFacets 使用）
 *
 * 采用 raw SQL，避免 Prisma groupBy 在复杂关系 where 下的兼容性问题。
 */
/** Prisma 字段名 → 数据库列名 */
const columnMap: Record<string, string> = {
  type: "type",
  isPublished: "is_published",
  isBuiltin: "is_builtin",
};

export async function groupCharacters<G extends CharacterGroupField>(
  group: [G, ...G[]],
  filter: CharacterFilter = {}
): Promise<CharacterGroupResult<G>[]> {
  const toCol = (f: string) => columnMap[f] ?? f;
  const selectCols = group.map((f) => `c."${toCol(f)}" AS "${f}"`).join(", ");
  const groupByCols = group.map((f) => `c."${toCol(f)}"`).join(", ");

  const conditions: Prisma.Sql[] = [];
  const keyword = filter.q?.trim();
  if (keyword) {
    conditions.push(
      Prisma.sql`(
        c."name" ILIKE ${`%${keyword}%`}
        OR EXISTS (
          SELECT 1
          FROM "_CharacterToTag" ctg
          JOIN "Tag" t ON t."id" = ctg."B"
          WHERE ctg."A" = c."id" AND t."name" ILIKE ${`%${keyword}%`}
        )
      )`
    );
  }
  if (filter.type) {
    if (Array.isArray(filter.type)) {
      conditions.push(Prisma.sql`c."type" = ANY(${filter.type})`);
    } else {
      conditions.push(Prisma.sql`c."type" = ${filter.type}`);
    }
  }
  if (filter.isPublished !== undefined) {
    conditions.push(Prisma.sql`c."is_published" = ${filter.isPublished}`);
  }
  if (filter.isBuiltin !== undefined) {
    conditions.push(Prisma.sql`c."is_builtin" = ${filter.isBuiltin}`);
  }
  if (filter.chatTopicIds?.length) {
    conditions.push(
      relationExistsCondition(
        "_CharacterToChatTopic",
        "A",
        "B",
        filter.chatTopicIds
      )
    );
  }
  if (filter.albumIds?.length) {
    conditions.push(
      relationExistsCondition("_AlbumToCharacter", "B", "A", filter.albumIds)
    );
  }
  if (filter.podcastIds?.length) {
    conditions.push(
      relationExistsCondition(
        "_CharacterToPodcast",
        "A",
        "B",
        filter.podcastIds
      )
    );
  }

  const whereClause =
    conditions.length > 0
      ? Prisma.sql`WHERE ${Prisma.join(conditions, " AND ")}`
      : Prisma.empty;

  const results = await db.$queryRaw<Record<string, unknown>[]>`
    SELECT ${Prisma.raw(selectCols)}, COUNT(*) AS count
    FROM "Character" c
    ${whereClause}
    GROUP BY ${Prisma.raw(groupByCols)}
  `;

  return results.map((row) => {
    const item: Record<string, unknown> = { count: Number(row.count) };
    for (const field of group) {
      item[field] = row[field];
    }
    return item as CharacterGroupResult<G>;
  });
}

/**
 * 按 ID 查询单个角色
 *
 * @param id - 角色主键
 * @param options - 可选，include 关联 / count 计数
 * @returns 角色，不存在时为 null
 */
export async function getCharacter<
  I extends CharacterInclude | undefined = undefined,
  C extends CharacterCount | undefined = undefined,
>(
  id: string,
  options: CharactersOptions<I, C> = {} as CharactersOptions<I, C>
): Promise<CharacterReturn<I, C> | null> {
  const row = await db.character.findUnique({
    where: { id },
    include: buildInclude(options.include, options.count),
  });

  return (row as CharacterReturn<I, C>) ?? null;
}

/**
 * 创建角色
 *
 * @param data - 创建所需字段（必填：name、intro、avatar、prompt、designerName、designerAvatar、animatorName、animatorAvatar）
 * @returns 创建后的完整记录
 */
export function createCharacter(
  data: CreateCharacterInput
): Promise<Character> {
  return db.character.create({ data });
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
export function updateCharacter(
  id: string,
  data: UpdateCharacterInput
): Promise<Character> {
  return db.character.update({
    where: { id },
    data,
  });
}

/**
 * 按 ID 删除角色
 *
 * 返回被删除前的记录（用于审计或回显）。
 *
 * @param id - 角色主键
 * @returns 被删除前的记录
 */
export function deleteCharacter(id: string): Promise<Character> {
  return db.character.delete({
    where: { id },
  });
}
