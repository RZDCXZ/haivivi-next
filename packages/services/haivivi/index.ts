/**
 * Haivivi 服务模块
 *
 * 提供数据库操作的服务函数，供 admin 和 www 应用复用
 *
 * 服务层职责：
 * - 封装数据库操作逻辑
 * - 提供类型安全的函数接口
 * - 不包含输入验证逻辑（由业务层 Actions 处理）
 */

import { ErrCode as AlbumErrCode } from "./album/errors";
import { ErrCode as ChatTopicErrCode } from "./chat-topic/errors";
import { ErrCode as LeadErrCode } from "./lead/errors";
import { ErrCode as PageErrCode } from "./page/errors";
import { ErrCode as PresetPromptErrCode } from "./preset-prompt/errors";
import { ErrCode as PromotionErrCode } from "./promotion/errors";
import { ErrCode as RoleErrCode } from "./role/errors";
import { ErrCode as SongErrCode } from "./song/errors";
import { ErrCode as TagErrCode } from "./tag/errors";
import { ErrCode as WishlistErrCode } from "./wishlist/errors";

/** 汇总所有业务错误码 */
export const ErrCode = {
  ...AlbumErrCode,
  ...ChatTopicErrCode,
  ...LeadErrCode,
  ...PageErrCode,
  ...PresetPromptErrCode,
  ...PromotionErrCode,
  ...RoleErrCode,
  ...SongErrCode,
  ...TagErrCode,
  ...WishlistErrCode,
} as const;

// 按业务模块导出
export * from "./album";
export * from "./chat-topic";
export * from "./common";
export * from "./facet";
export * from "./lead";
export * from "./page";
export * from "./preset-prompt";
export * from "./promotion";
export * from "./role";
export * from "./song";
export * from "./tag";
export * from "./wishlist";
