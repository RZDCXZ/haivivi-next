/**
 * Haivivi 服务模块
 *
 * 提供数据库操作的服务函数，供 admin 和 www 应用复用
 *
 * 服务层职责：
 * - 封装数据库操作逻辑
 * - 提供类型安全的函数接口
 * - 不包含输入验证逻辑（由业务层 Actions 处理）
 *
 * 使用方式:
 * ```ts
 * import { presetPromptService } from "@repo/services/haivivi";
 *
 * // 调用服务函数
 * await presetPromptService.createPresetPrompt({ title: "...", content: "..." });
 * ```
 */

export * from "./album";
// 按业务模块导出命名空间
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
