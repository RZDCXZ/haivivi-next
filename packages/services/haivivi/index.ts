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

// 按业务模块导出
export * from "./album";
export * from "./audio-track";
export * from "./campaign";
export * from "./character";
export * from "./chat-topic";
export * from "./device";
export * from "./device-gift-card";
export { ErrCode } from "./errors";
export * from "./facet";
export * from "./feedback";
export * from "./figurine";
export * from "./lead";
export * from "./notification";
export * from "./page";
export * from "./podcast";
export * from "./preset-prompt";
export * from "./tag";
export * from "./virtual-device";
export * from "./voice";
export * from "./wishlist";
