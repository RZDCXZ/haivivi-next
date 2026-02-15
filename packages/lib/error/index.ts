/**
 * 服务层统一错误类
 *
 * 用于在 service 层抛出结构化的业务错误，
 * 由 action 层（makeAction）统一捕获并转换为 ActionResult。
 */
export class ServiceError extends Error {
  code: string;
  details?: unknown;

  constructor(code: string, message: string, details?: unknown) {
    super(message);
    this.name = "ServiceError";
    this.code = code;
    this.details = details;
  }
}
