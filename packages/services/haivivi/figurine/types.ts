import type { Campaign, Character, Figurine } from "@repo/db";

import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * Figurine 小塑像 - Prisma re-exports
 * -----------------------------------------------------------------------------------------------*/

export type { Figurine };

/**
 * 创建小塑像入参
 *
 * 不含 id、createdAt、updatedAt。
 */
export type CreateFigurineInput = Omit<
  Figurine,
  "id" | "createdAt" | "updatedAt"
>;

/**
 * 更新小塑像入参
 *
 * 字段均可选。
 */
export type UpdateFigurineInput = Partial<CreateFigurineInput>;

/**
 * 列表/统计筛选条件
 *
 * 用于 listFigurines、countFigurines 的 where。
 */
export type FigurineFilter = {
  /** 名称关键词，模糊匹配（不区分大小写） */
  q?: string;
  /** 是否只查内置 / 非内置 */
  isBuiltin?: boolean;
  /** 按角色 ID 筛选，支持单个或数组 */
  characterId?: string | string[];
};

/* -------------------------------------------------------------------------------------------------
 * Figurine 小塑像 - 动态 Include / Count
 * -----------------------------------------------------------------------------------------------*/

/** 小塑像可包含的关联 */
export type FigurineInclude = {
  character?: boolean;
  campaigns?: boolean;
};

/** 小塑像可计数的关联 */
export type FigurineCount = {
  campaigns?: boolean;
};

/** 小塑像关联实体映射 */
export type FigurineRelations = {
  character: Character;
  campaigns: Campaign[];
};

/** 根据 FigurineInclude 提取关联字段 */
type PickRelations<I extends FigurineInclude | undefined> =
  I extends FigurineInclude
    ? {
        [K in keyof FigurineRelations as I[K & keyof I] extends true
          ? K
          : never]: FigurineRelations[K];
      }
    : unknown;

/** 根据 FigurineCount 提取计数字段 */
type PickCounts<C extends FigurineCount | undefined> = C extends FigurineCount
  ? {
      _count: {
        [K in keyof C as C[K] extends true ? K : never]: number;
      };
    }
  : unknown;

/** 根据 include 和 count 推断小塑像返回类型 */
export type FigurineReturn<
  I extends FigurineInclude | undefined = undefined,
  C extends FigurineCount | undefined = undefined,
> = Figurine & PickRelations<I> & PickCounts<C>;

/** listFigurines / getFigurine 共用的 options */
export type FigurinesOptions<
  I extends FigurineInclude | undefined = undefined,
  C extends FigurineCount | undefined = undefined,
> = {
  include?: I;
  count?: C;
};

/* -------------------------------------------------------------------------------------------------
 * Figurine 小塑像 - 聚合
 * -----------------------------------------------------------------------------------------------*/

/** 小塑像可聚合字段 */
export type FigurineGroupField = "characterId" | "isBuiltin";

/** 小塑像聚合结果 */
export type FigurineGroupResult<F extends FigurineGroupField> = {
  [K in F]: Figurine[K];
} & {
  count: number;
};

/**
 * 列表查询参数
 *
 * 分页（Query） + FigurineFilter。
 */
export type ListFigurinesQuery = Query<FigurineFilter>;
