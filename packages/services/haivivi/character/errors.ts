/**
 * 角色模块错误码
 *
 * 供 Actions 层做业务错误返回。
 */
export const ErrCode = {
  /** 指定 ID 的角色不存在 */
  CHARACTER_NOT_FOUND: "CHARACTER_NOT_FOUND",
} as const;
