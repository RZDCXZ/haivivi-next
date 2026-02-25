import { db, type Prisma } from "@repo/db";

import type {
  CreatePageInput,
  ListPagesQuery,
  Page,
  PageFilter,
  UpdatePageInput,
} from "./types";

/**
 * 页面服务
 *
 * CRUD 与分页列表，仅做数据访问，入参校验由上层（Actions）负责。
 */

function buildWhereClause(filter: PageFilter): Prisma.PageWhereInput {
  const { search, ...rest } = filter;
  return {
    ...rest,
    ...(search && {
      name: { contains: search, mode: "insensitive" as const },
    }),
  };
}

/** 分页查询页面列表 */
export function listPages(query: ListPagesQuery = {}): Promise<Page[]> {
  const { page = 0, size = 20, ...filter } = query;
  const skip = page * size;

  return db.page.findMany({
    where: buildWhereClause(filter),
    orderBy: { id: "desc" },
    skip,
    take: size,
  });
}

/** 统计页面总数 */
export function countPages(filter: PageFilter = {}): Promise<number> {
  return db.page.count({
    where: buildWhereClause(filter),
  });
}

/** 按 ID 查询单个页面 */
export function getPage(id: number): Promise<Page | null> {
  return db.page.findUnique({ where: { id } });
}

/** 创建页面 */
export function createPage(data: CreatePageInput): Promise<Page> {
  return db.page.create({ data });
}

/** 更新页面 */
export function updatePage(id: number, data: UpdatePageInput): Promise<Page> {
  return db.page.update({ where: { id }, data });
}

/** 删除页面 */
export function deletePage(id: number): Promise<Page> {
  return db.page.delete({ where: { id } });
}
