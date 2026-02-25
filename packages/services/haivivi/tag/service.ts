import { db, Prisma } from "@repo/db";
import { ServiceError } from "@repo/lib/error";

import { ErrCode } from "./errors";
import type {
  CreateTagInput,
  ListTagsQuery,
  Tag,
  TagFilter,
  TagInclude,
  TagReturn,
  TagsOptions,
  UpdateTagInput,
} from "./types";

/**
 * 标签服务
 *
 * CRUD 与分页列表，仅做数据访问，入参校验由上层（Actions）负责。
 */

function buildWhereClause(filter: TagFilter): Prisma.TagWhereInput {
  const { q, ...rest } = filter;
  return {
    ...rest,
    ...(q && {
      name: { contains: q, mode: "insensitive" as const },
    }),
  };
}

const includeKeys = ["characters"] as const;

function buildInclude(include?: TagInclude): Prisma.TagInclude | undefined {
  const prismaInclude: Prisma.TagInclude = {};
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
 * 分页查询标签列表
 *
 * @param query - 分页（page, size）与筛选条件，默认 page=0, size=10
 * @param options - 可选，include 关联
 * @returns 当前页的标签列表
 */
export async function listTags<I extends TagInclude | undefined = undefined>(
  query: ListTagsQuery = {},
  options: TagsOptions<I> = {} as TagsOptions<I>
): Promise<TagReturn<I>[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  const rows = await db.tag.findMany({
    where: buildWhereClause(filter),
    include: buildInclude(options.include),
    orderBy: { createdAt: "desc" },
    skip,
    take: size,
  });

  return rows as TagReturn<I>[];
}

/**
 * 统计标签总数
 *
 * @param filter - 筛选条件（不含 page/size）
 * @returns 总记录数
 */
export async function countTags(filter: TagFilter = {}): Promise<number> {
  return await db.tag.count({
    where: buildWhereClause(filter),
  });
}

/**
 * 按 ID 查询单个标签
 *
 * @param id - 标签主键
 * @param options - 可选，include 关联
 * @returns 标签，不存在时为 null
 */
export async function getTag<I extends TagInclude | undefined = undefined>(
  id: string,
  options: TagsOptions<I> = {} as TagsOptions<I>
): Promise<TagReturn<I> | null> {
  const row = await db.tag.findUnique({
    where: { id },
    include: buildInclude(options.include),
  });

  return (row as TagReturn<I>) ?? null;
}

/**
 * 创建标签
 *
 * @param data - 创建所需字段
 * @returns 创建后的完整记录
 * @throws ServiceError — TAG_NAME_DUPLICATE 名称重复时
 */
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

/**
 * 更新标签
 *
 * @param id - 标签主键
 * @param data - 待更新字段（部分即可）
 * @returns 更新后的完整记录
 * @throws ServiceError — TAG_NAME_DUPLICATE 名称重复时
 */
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

/**
 * 删除标签（Prisma 隐式多对多会自动清理 join table）
 *
 * @param id - 标签主键
 * @returns 被删除前的记录
 */
export function deleteTag(id: string): Promise<Tag> {
  return db.tag.delete({ where: { id } });
}
