import { db } from "@repo/db";

import type {
  CreatePageInput,
  ListPagesQuery,
  Page,
  PageFilter,
  UpdatePageInput,
} from "./types";

/**
 * Page 服务函数
 *
 * 服务层只负责数据库操作，输入验证由业务层（Actions）处理
 */

const buildWhereClause = ({ search, ...rest }: PageFilter) => ({
  ...rest,
  ...(search && {
    name: { contains: search, mode: "insensitive" as const },
  }),
});

/** 获取页面列表 */
export async function listPages(query: ListPagesQuery = {}): Promise<Page[]> {
  const { page = 0, size = 20, ...filter } = query;
  const skip = page * size;

  const pages = await db.page.findMany({
    where: buildWhereClause(filter),
    orderBy: { id: "desc" },
    skip,
    take: size,
  });

  return pages;
}

/** 获取页面列表总数 */
export async function countPages(filter: PageFilter = {}): Promise<number> {
  return await db.page.count({
    where: buildWhereClause(filter),
  });
}

/** 获取单个页面 */
export async function getPage(id: number): Promise<Page | null> {
  return await db.page.findUnique({
    where: { id },
  });
}

/** 创建页面 */
export async function createPage(data: CreatePageInput): Promise<Page> {
  return await db.page.create({ data });
}

/** 更新页面 */
export async function updatePage(
  id: number,
  data: UpdatePageInput
): Promise<Page> {
  return await db.page.update({
    where: { id },
    data,
  });
}

/** 删除页面 */
export async function deletePage(id: number): Promise<Page> {
  return await db.page.delete({
    where: { id },
  });
}
