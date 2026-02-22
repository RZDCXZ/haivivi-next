/**
 * 设备模块错误码
 *
 * 供 Actions 层做业务错误返回。
 */
export const ErrCode = {
  /** 指定 ID 的设备不存在 */
  DEVICE_NOT_FOUND: "DEVICE_NOT_FOUND",
} as const;
