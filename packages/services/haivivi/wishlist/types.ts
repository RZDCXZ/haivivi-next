import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * Wishlist 心愿单
 * -----------------------------------------------------------------------------------------------*/

export type WishlistItem = {
  id: string;
  name: string; // 角色名
  animation: string; // 原型
  userId: string; // 用户 ID
  user?: {
    id: string;
    name: string;
    palid?: string;
  };
  createdAt: Date;
  updatedAt: Date;
};

export type WishlistFilter = {
  search?: string; // 角色名/原型
  createdAt?: [string, string]; // [startDate, endDate] ISO string
};

export type ListWishlistQuery = Query<WishlistFilter>;
