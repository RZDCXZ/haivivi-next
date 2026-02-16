import { db, Prisma } from "@repo/db";

import type {
  ChatTopic,
  ChatTopicFilter,
  ChatTopicGroupField,
  ChatTopicGroupResult,
  ListChatTopicsQuery,
} from "./types";

/**
 * ChatTopic 服务函数
 *
 * 服务层只负责数据库操作，输入验证由业务层（Actions）处理
 */

/** 角色关联 include 配置 */
const rolesInclude = {
  roles: { select: { id: true, name: true, avatar: true } },
} as const;

const buildWhereClause = ({
  q,
  isBuiltin,
  isPublished,
  roles,
}: ChatTopicFilter) => ({
  ...(q && {
    name: { contains: q, mode: "insensitive" as const },
  }),
  ...(isBuiltin !== undefined && { isBuiltin }),
  ...(isPublished !== undefined && { isPublished }),
  ...(roles && {
    roles: {
      some: {
        id: { in: Array.isArray(roles) ? roles : [roles] },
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
    include: rolesInclude,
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

/** 获取单个聊天主题 */
export async function getChatTopic(id: string): Promise<ChatTopic | null> {
  const topic = await db.chatTopic.findUnique({
    where: { id },
    include: rolesInclude,
  });

  return topic;
}

/** 删除聊天主题 */
export async function deleteChatTopic(id: string): Promise<ChatTopic> {
  const topic = await db.chatTopic.delete({
    where: { id },
    include: rolesInclude,
  });

  return topic;
}

/**
 * 聊天主题聚合查询（供 countFacets 使用）
 *
 * 不使用 Prisma groupBy，原因：
 * 1. roles 是多对多关联，需要 JOIN 隐式关联表展开后按单个 role ID 分组，
 *    Prisma groupBy 仅支持标量字段，无法对关联字段聚合
 * 2. 统一用 raw SQL 处理所有字段，避免关联字段与标量字段走两套逻辑
 */
export async function groupChatTopics<G extends ChatTopicGroupField>(
  group: [G, ...G[]],
  filter: ChatTopicFilter = {}
): Promise<ChatTopicGroupResult<G>[]> {
  const hasRoles = group.includes("roles" as G);

  // SELECT: roles 用关联表的 Role ID，其余用列名
  const selectCols = group
    .map((f) => (f === "roles" ? 'r."B" AS "roles"' : `ct."${f}"`))
    .join(", ");

  // FROM: 有 roles 时 JOIN Prisma 隐式多对多关联表
  const from = hasRoles
    ? '"ChatTopic" ct JOIN "_ChatTopicToRole" r ON r."A" = ct."id"'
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
  if (filter.roles) {
    const roleIds = Array.isArray(filter.roles) ? filter.roles : [filter.roles];
    conditions.push(
      Prisma.sql`EXISTS (SELECT 1 FROM "_ChatTopicToRole" WHERE "A" = ct."id" AND "B" = ANY(${roleIds}))`
    );
  }
  const whereClause =
    conditions.length > 0
      ? Prisma.sql`WHERE ${Prisma.join(conditions, " AND ")}`
      : Prisma.empty;

  // GROUP BY: roles 用关联表列
  const groupByCols = group
    .map((f) => (f === "roles" ? 'r."B"' : `ct."${f}"`))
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
