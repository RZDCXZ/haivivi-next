/**
 * 小塑像模块错误码
 *
 * 供 Actions 层做业务错误返回。
 */
export const ErrCode = {
  /** 指定 ID 的小塑像不存在 */
  FIGURINE_NOT_FOUND: "FIGURINE_NOT_FOUND",
} as const;
