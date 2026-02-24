import { db, Prisma } from "@repo/db";

import type {
  ChatTopic,
  ChatTopicFilter,
  ChatTopicGroupField,
  ChatTopicGroupResult,
  ListChatTopicsQuery,
  UpdateChatTopicInput,
} from "./types";

/**
 * ChatTopic 服务函数
 *
 * 服务层只负责数据库操作，输入验证由业务层（Actions）处理
 */

/** 角色（Character）关联 include 配置 */
const charactersInclude = {
  characters: { select: { id: true, name: true, avatar: true } },
} as const;

const buildWhereClause = ({
  q,
  isBuiltin,
  isPublished,
  characters,
}: ChatTopicFilter) => ({
  ...(q && {
    name: { contains: q, mode: "insensitive" as const },
  }),
  ...(isBuiltin !== undefined && { isBuiltin }),
  ...(isPublished !== undefined && { isPublished }),
  ...(characters && {
    characters: {
      some: {
        id: { in: Array.isArray(characters) ? characters : [characters] },
      },
    },
  }),
});

/** 获取聊天主题列表 */
export async function listChatTopics(
  query: ListChatTopicsQuery = {}
): Promise<ChatTopic[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  const topics = await db.chatTopic.findMany({
    where: buildWhereClause(filter),
    include: charactersInclude,
    orderBy: { createdAt: "desc" },
    skip,
    take: size,
  });

  return topics;
}

/** 获取聊天主题列表总数 */
export async function countChatTopics(
  filter: ChatTopicFilter = {}
): Promise<number> {
  return await db.chatTopic.count({
    where: buildWhereClause(filter),
  });
}

/** 获取全部聊天主题（供筛选下拉使用） */
export async function listAllChatTopics(): Promise<
  { id: string; name: string }[]
> {
  return await db.chatTopic.findMany({
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });
}

/** 获取单个聊天主题 */
export async function getChatTopic(id: string): Promise<ChatTopic | null> {
  const topic = await db.chatTopic.findUnique({
    where: { id },
    include: charactersInclude,
  });

  return topic;
}

/** 删除聊天主题 */
export async function deleteChatTopic(id: string): Promise<ChatTopic> {
  const topic = await db.chatTopic.delete({
    where: { id },
    include: charactersInclude,
  });

  return topic;
}

/** 更新聊天主题 */
export async function updateChatTopic(
  id: string,
  data: UpdateChatTopicInput
): Promise<ChatTopic> {
  return await db.chatTopic.update({
    where: { id },
    data,
    include: charactersInclude,
  });
}

/**
 * 聊天主题聚合查询（供 countFacets 使用）
 *
 * 不使用 Prisma groupBy，原因：
 * 1. characters 是多对多关联，需要 JOIN 隐式关联表展开后按单个 character ID 分组，
 *    Prisma groupBy 仅支持标量字段，无法对关联字段聚合
 * 2. 统一用 raw SQL 处理所有字段，避免关联字段与标量字段走两套逻辑
 */
export async function groupChatTopics<G extends ChatTopicGroupField>(
  group: [G, ...G[]],
  filter: ChatTopicFilter = {}
): Promise<ChatTopicGroupResult<G>[]> {
  const hasCharacters = group.includes("characters" as G);

  // SELECT: characters 用关联表的 Character ID（_CharacterToChatTopic 的 A 列），其余用列名
  const selectCols = group
    .map((f) => (f === "characters" ? 'r."A" AS "characters"' : `ct."${f}"`))
    .join(", ");

  // FROM: 有 characters 时 JOIN Prisma 隐式多对多关联表（表名按字母序 _CharacterToChatTopic，A=Character id, B=ChatTopic id）
  const from = hasCharacters
    ? '"ChatTopic" ct JOIN "_CharacterToChatTopic" r ON r."B" = ct."id"'
    : '"ChatTopic" ct';

  // WHERE
  const conditions: Prisma.Sql[] = [];
  if (filter.q) {
    conditions.push(Prisma.sql`ct."name" ILIKE ${`%${filter.q}%`}`);
  }
  if (filter.isBuiltin !== undefined) {
    conditions.push(Prisma.sql`ct."isBuiltin" = ${filter.isBuiltin}`);
  }
  if (filter.isPublished !== undefined) {
    conditions.push(Prisma.sql`ct."isPublished" = ${filter.isPublished}`);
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

  // GROUP BY: characters 用关联表列（A = Character id）
  const groupByCols = group
    .map((f) => (f === "characters" ? 'r."A"' : `ct."${f}"`))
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
