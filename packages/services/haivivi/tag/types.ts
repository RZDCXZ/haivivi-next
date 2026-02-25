import type { Character, Tag } from "@repo/db";

import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * Tag 标签 - Prisma re-exports
 * -----------------------------------------------------------------------------------------------*/

export type { Tag };

/**
 * 创建标签入参
 *
 * 不含 id、createdAt、updatedAt。
 */
export type CreateTagInput = Omit<Tag, "id" | "createdAt" | "updatedAt">;

/**
 * 更新标签入参
 *
 * 字段均可选。
 */
export type UpdateTagInput = Partial<CreateTagInput>;

/**
 * 列表/统计筛选条件
 *
 * 用于 listTags、countTags 的 where。
 */
export type TagFilter = {
  /** 按名称模糊搜索 */
  q?: string;
};

/* -------------------------------------------------------------------------------------------------
 * Tag 标签 - 动态 Include
 * -----------------------------------------------------------------------------------------------*/

/** 标签可包含的关联 */
export type TagInclude = {
  characters?: boolean;
};

/** 标签关联实体映射 */
export type TagRelations = {
  characters: Character[];
};

/** 根据 TagInclude 提取关联字段 */
type PickRelations<I extends TagInclude | undefined> = I extends TagInclude
  ? {
      [K in keyof TagRelations as I[K & keyof I] extends true
        ? K
        : never]: TagRelations[K];
    }
  : unknown;

/** 根据 include 推断标签返回类型 */
export type TagReturn<I extends TagInclude | undefined = undefined> = Tag &
  PickRelations<I>;

/** listTags / getTag 共用的 options */
export type TagsOptions<I extends TagInclude | undefined = undefined> = {
  include?: I;
};

/**
 * 列表查询参数
 *
 * 分页（Query） + TagFilter。
 */
export type ListTagsQuery = Query<TagFilter>;
