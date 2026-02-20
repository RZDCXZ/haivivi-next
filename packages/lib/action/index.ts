/**
 * Server Action 统一错误处理工具
 *
 * 将服务层函数包装为 Server Action，统一捕获错误并转换为 ActionResult。
 *
 * @example
 * ```ts
 * import { makeAction } from "@repo/lib/action";
 * import { deleteChatTopic } from "@repo/services/haivivi";
 *
 * export const deleteChatTopicAction = makeAction(deleteChatTopic);
 * // deleteChatTopicAction(id: string) => Promise<ActionResult<ChatTopic>>
 * ```
 */

/** 结构化错误信息 */
export type ActionError = {
  code: string;
  message: string;
  details?: Record<string, string>;
};

/** Action 返回结果（Discriminated Union） */
export type ActionResult<T = void> =
  | { success: true; data: T }
  | { success: false; error: ActionError };

/**
 * 将 unknown 错误转换为 ActionError
 *
 * 识别带有 code 属性的 ServiceError（通过 duck typing，无需依赖 ServiceError 类）
 */
function toActionError(e: unknown): ActionError {
  if (
    e !== null &&
    e !== undefined &&
    typeof e === "object" &&
    "code" in e &&
    typeof (e as Record<string, unknown>).code === "string" &&
    "message" in e &&
    typeof (e as Record<string, unknown>).message === "string"
  ) {
    return {
      code: (e as { code: string }).code,
      message: (e as { message: string }).message,
      details:
        "details" in e
          ? (e as { details: Record<string, string> }).details
          : undefined,
    };
  }

  if (e instanceof Error) {
    return { code: "INTERNAL_ERROR", message: e.message };
  }

  return { code: "INTERNAL_ERROR", message: "操作失败" };
}

/**
 * 将服务函数包装为 Server Action
 *
 * - 自动捕获错误，转换为 ActionResult
 * - 保留原函数的参数类型
 * - 通过 duck typing 识别 ServiceError，提取 code/message/details
 */
export function makeAction<Args extends unknown[], R>(
  fn: (...args: Args) => Promise<R>
): (...args: Args) => Promise<ActionResult<R>> {
  return async (...args: Args): Promise<ActionResult<R>> => {
    try {
      const data = await fn(...args);
      return { success: true, data };
    } catch (e) {
      return { success: false, error: toActionError(e) };
    }
  };
}
