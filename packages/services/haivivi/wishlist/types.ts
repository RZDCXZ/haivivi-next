import type { User, Wishlist } from "@repo/db";

import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * Wishlist 心愿单 - Prisma re-exports
 * -----------------------------------------------------------------------------------------------*/

export type { Wishlist };

/**
 * 列表/统计筛选条件
 */
export type WishlistFilter = {
  /** 角色名/原型搜索 */
  search?: string;
  /** [startDate, endDate] ISO string */
  createdAt?: [string, string];
};

/* -------------------------------------------------------------------------------------------------
 * Wishlist 心愿单 - 动态 Include
 * -----------------------------------------------------------------------------------------------*/

/** 心愿单可包含的关联 */
export type WishlistInclude = {
  user?: boolean;
};

/** 心愿单关联实体映射 */
export type WishlistRelations = {
  user: User;
};

/** 根据 WishlistInclude 提取关联字段 */
type PickRelations<I extends WishlistInclude | undefined> =
  I extends WishlistInclude
    ? {
        [K in keyof WishlistRelations as I[K & keyof I] extends true
          ? K
          : never]: WishlistRelations[K];
      }
    : unknown;

/** 根据 include 推断心愿单返回类型 */
export type WishlistReturn<I extends WishlistInclude | undefined = undefined> =
  Wishlist & PickRelations<I>;

/** listWishlists / getWishlist 共用的 options */
export type WishlistsOptions<
  I extends WishlistInclude | undefined = undefined,
> = {
  include?: I;
};

/**
 * 列表查询参数
 *
 * 分页（Query） + WishlistFilter。
 */
export type ListWishlistQuery = Query<WishlistFilter>;
