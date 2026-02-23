import { db, Prisma } from "@repo/db";
import { ServiceError } from "@repo/lib/error";

import { ErrCode } from "./errors";
import type {
  CreateTagInput,
  ListTagsQuery,
  Tag,
  TagFilter,
  UpdateTagInput,
} from "./types";

/**
 * Tag 服务函数
 *
 * 服务层只负责数据库操作，输入验证由业务层（Actions）处理
 */

const buildWhereClause = ({ q, ...rest }: TagFilter) => ({
  ...rest,
  ...(q && {
    name: { contains: q, mode: "insensitive" as const },
  }),
});

/** 获取标签列表 */
export async function listTags(query: ListTagsQuery = {}): Promise<Tag[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  const tags = await db.tag.findMany({
    where: buildWhereClause(filter),
    orderBy: { createdAt: "desc" },
    skip,
    take: size,
  });

  return tags;
}

/** 获取标签列表总数 */
export async function countTags(filter: TagFilter = {}): Promise<number> {
  return await db.tag.count({
    where: buildWhereClause(filter),
  });
}

/** 获取单个标签 */
export async function getTag(id: string): Promise<Tag | null> {
  const tag = await db.tag.findUnique({
    where: { id },
  });

  return tag;
}

/** 创建标签 */
export async function createTag(data: CreateTagInput): Promise<Tag> {
  try {
    return await db.tag.create({ data });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new ServiceError(ErrCode.TAG_NAME_DUPLICATE, "标签名称已存在", {
        name: "标签名称已存在",
      });
    }

    throw error;
  }
}

/** 更新标签 */
export async function updateTag(
  id: string,
  data: UpdateTagInput
): Promise<Tag> {
  try {
    return await db.tag.update({
      where: { id },
      data,
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new ServiceError(ErrCode.TAG_NAME_DUPLICATE, "标签名称已存在", {
        name: "标签名称已存在",
      });
    }

    throw error;
  }
}

/** 获取标签关联的角色列表 */
export async function getTagCharacters(
  id: string
): Promise<{ id: string; name: string }[]> {
  const tag = await db.tag.findUnique({
    where: { id },
    include: {
      characters: { select: { id: true, name: true } },
    },
  });

  return tag?.characters ?? [];
}

/** 删除标签（Prisma 隐式多对多会自动清理 join table） */
export async function deleteTag(id: string): Promise<Tag> {
  return await db.tag.delete({ where: { id } });
}
