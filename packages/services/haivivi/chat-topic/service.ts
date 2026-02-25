import { db, Prisma } from "@repo/db";

import type {
  ChatTopic,
  ChatTopicFilter,
  ChatTopicGroupField,
  ChatTopicGroupResult,
  ChatTopicInclude,
  ChatTopicReturn,
  ChatTopicsOptions,
  ListChatTopicsQuery,
  UpdateChatTopicInput,
} from "./types";

/**
 * 聊天主题服务
 *
 * CRUD 与分页列表，仅做数据访问，入参校验由上层（Actions）负责。
 */

function buildWhereClause(filter: ChatTopicFilter): Prisma.ChatTopicWhereInput {
  const { q, isBuiltin, isPublished, characters } = filter;
  return {
    ...(q && {
      name: { contains: q, mode: "insensitive" as const },
    }),
    ...(isBuiltin !== undefined && { isBuiltin }),
    ...(isPublished !== undefined && { isPublished }),
    ...(characters && {
      characters: {
        some: {
          id: {
            in: Array.isArray(characters) ? characters : [characters],
          },
        },
      },
    }),
  };
}

const includeKeys = ["characters"] as const;

function buildInclude(
  include?: ChatTopicInclude
): Prisma.ChatTopicInclude | undefined {
  const prismaInclude: Prisma.ChatTopicInclude = {};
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
 * 分页查询聊天主题列表
 *
 * 支持名称关键词筛选，按创建时间倒序。
 * 通过 options.include 动态加载关联。
 *
 * @param query - 分页（page, size）与筛选条件，默认 page=0, size=10
 * @param options - 可选，include 关联
 * @returns 当前页的聊天主题列表
 */
export async function listChatTopics<
  I extends ChatTopicInclude | undefined = undefined,
>(
  query: ListChatTopicsQuery = {},
  options: ChatTopicsOptions<I> = {} as ChatTopicsOptions<I>
): Promise<ChatTopicReturn<I>[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  const rows = await db.chatTopic.findMany({
    where: buildWhereClause(filter),
    include: buildInclude(options.include),
    orderBy: { createdAt: "desc" },
    skip,
    take: size,
  });

  return rows as ChatTopicReturn<I>[];
}

/**
 * 统计聊天主题总数
 *
 * @param filter - 筛选条件（不含 page/size）
 * @returns 总记录数
 */
export async function countChatTopics(
  filter: ChatTopicFilter = {}
): Promise<number> {
  return await db.chatTopic.count({
    where: buildWhereClause(filter),
  });
}

/**
 * 获取全部聊天主题（供筛选下拉使用）
 */
export async function listAllChatTopics(): Promise<
  { id: string; name: string }[]
> {
  return await db.chatTopic.findMany({
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });
}

/**
 * 按 ID 查询单个聊天主题
 *
 * @param id - 聊天主题主键
 * @param options - 可选，include 关联
 * @returns 聊天主题，不存在时为 null
 */
export async function getChatTopic<
  I extends ChatTopicInclude | undefined = undefined,
>(
  id: string,
  options: ChatTopicsOptions<I> = {} as ChatTopicsOptions<I>
): Promise<ChatTopicReturn<I> | null> {
  const row = await db.chatTopic.findUnique({
    where: { id },
    include: buildInclude(options.include),
  });

  return (row as ChatTopicReturn<I>) ?? null;
}

/**
 * 更新聊天主题
 *
 * @param id - 聊天主题主键
 * @param data - 待更新字段（部分即可）
 * @returns 更新后的完整记录
 */
export function updateChatTopic(
  id: string,
  data: UpdateChatTopicInput
): Promise<ChatTopic> {
  return db.chatTopic.update({ where: { id }, data });
}

/**
 * 删除聊天主题
 *
 * @param id - 聊天主题主键
 * @returns 被删除前的记录
 */
export function deleteChatTopic(id: string): Promise<ChatTopic> {
  return db.chatTopic.delete({ where: { id } });
}

/**
 * 聊天主题聚合查询（供 countFacets 使用）
 *
 * 采用 raw SQL，原因：
 * characters 是多对多关联，需 JOIN 隐式关联表展开后按单个 character ID 分组。
 */
const columnMap: Record<string, string> = {
  isBuiltin: "is_builtin",
  isPublished: "is_published",
};

const toCol = (f: string) => columnMap[f] ?? f;

export async function groupChatTopics<G extends ChatTopicGroupField>(
  group: [G, ...G[]],
  filter: ChatTopicFilter = {}
): Promise<ChatTopicGroupResult<G>[]> {
  const hasCharacters = group.includes("characters" as G);

  const selectCols = group
    .map((f) =>
      f === "characters"
        ? 'r."A" AS "characters"'
        : `ct."${toCol(f)}" AS "${f}"`
    )
    .join(", ");

  const from = hasCharacters
    ? '"ChatTopic" ct JOIN "_CharacterToChatTopic" r ON r."B" = ct."id"'
    : '"ChatTopic" ct';

  const conditions: Prisma.Sql[] = [];
  if (filter.q) {
    conditions.push(Prisma.sql`ct."name" ILIKE ${`%${filter.q}%`}`);
  }
  if (filter.isBuiltin !== undefined) {
    conditions.push(Prisma.sql`ct."is_builtin" = ${filter.isBuiltin}`);
  }
  if (filter.isPublished !== undefined) {
    conditions.push(Prisma.sql`ct."is_published" = ${filter.isPublished}`);
  }
  if (filter.characters) {
    const characterIds = Array.isArray(filter.characters)
      ? filter.characters
      : [filter.characters];
    conditions.push(
      Prisma.sql`EXISTS (SELECT 1 FROM "_CharacterToChatTopic" WHERE "B" = ct."id" AND "A" = ANY(${characterIds}))`
    );
  }
  const whereClause =
    conditions.length > 0
      ? Prisma.sql`WHERE ${Prisma.join(conditions, " AND ")}`
      : Prisma.empty;

  const groupByCols = group
    .map((f) => (f === "characters" ? 'r."A"' : `ct."${toCol(f)}"`))
    .join(", ");

  const results = await db.$queryRaw<Record<string, unknown>[]>`
    SELECT ${Prisma.raw(selectCols)}, COUNT(*) AS count
    FROM ${Prisma.raw(from)}
    ${whereClause}
    GROUP BY ${Prisma.raw(groupByCols)}
  `;

  return results.map((r) => {
    const item: Record<string, unknown> = { count: Number(r.count) };
    for (const field of group) {
      item[field] = r[field];
    }
    return item as ChatTopicGroupResult<G>;
  });
}
