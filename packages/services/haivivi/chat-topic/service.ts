import { db, type Prisma } from "@repo/db";

import type { ChatTopic, ChatTopicFilter, ListChatTopicsQuery } from "./types";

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

/** 聊天主题聚合查询（供 countFacets 使用） */
export async function groupChatTopics(
  query: { group: [string] } & ChatTopicFilter
) {
  const { group, ...filter } = query;
  const field = group[0];
  const where = buildWhereClause(filter);

  // 关联字段：通过 findMany + 手动统计
  if (field === "roles") {
    const topics = await db.chatTopic.findMany({
      where,
      select: { roles: { select: { id: true } } },
    });
    const countMap = new Map<string, number>();
    for (const topic of topics) {
      for (const role of topic.roles) {
        countMap.set(role.id, (countMap.get(role.id) ?? 0) + 1);
      }
    }
    return Array.from(countMap.entries()).map(([id, count]) => ({
      [field]: id,
      count,
    }));
  }

  // 标量字段：使用 groupBy
  const f = field as Prisma.ChatTopicScalarFieldEnum;
  const results = await db.chatTopic.groupBy({
    by: [f],
    where,
    _count: true,
  });

  return results.map((r) => ({
    [field]: r[f as keyof typeof r],
    count: r._count as number,
  }));
}
