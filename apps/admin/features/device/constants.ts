import type {
  DeviceAbnormalState,
  DeviceSaleState,
  DeviceState,
  DeviceStockState,
} from "@repo/services/haivivi";

/** 设备状态标签映射 */
export const stateLabels = {
  SHUTTING_DOWN: "关机中",
  SLEEPING: "休眠中",
  RESETTING: "重置中",
  READY: "就绪",
  RECORDING: "录音",
  WATTING_RESPONSE: "等待回复",
  PLAYING_AUDIO: "播放语音",
  IN_CALL: "通话",
} satisfies Record<DeviceState, string>;

/** 库存状态标签映射 */
export const stockStateLabels = {
  IN_STOCK: "在库",
  STOCK_OUT: "未在库",
} satisfies Record<DeviceStockState, string>;

/** 销售状态标签映射 */
export const saleStateLabels = {
  UNSPECIFIED: "未指定",
  WAITING: "可销售",
  SHIPPED: "已出售",
  RETURNED: "已退款",
  DESTROYED: "已销毁",
} satisfies Record<DeviceSaleState, string>;

/** 异常状态标签映射 */
export const abnormalStateLabels = {
  NO_ABNORMAL: "无异常",
  REFUNDED_NO_RECEIVED: "已退款但未收到",
  REFUND_ONLY: "仅退款",
  ABNORMAL_SHIPPING: "发货异常",
  PENDING_SHIPMENT: "待发货",
  IN_USE_AFTER_DESTRUCTION: "销毁后仍在使用",
  ACTIVED_BEFORE_SHIPPING: "在库激活",
  ACTIVED_AFTER_DESTRUCTION: "销毁后被激活",
} satisfies Record<DeviceAbnormalState, string>;

/** 设备状态颜色映射 */
export const stateColorClassNames = {
  SHUTTING_DOWN: "bg-gray-500",
  SLEEPING: "bg-slate-500/60",
  RESETTING: "bg-purple-500",
  READY: "bg-green-500",
  RECORDING: "bg-rose-500",
  WATTING_RESPONSE: "bg-amber-500",
  PLAYING_AUDIO: "bg-sky-500",
  IN_CALL: "bg-yellow-500",
} satisfies Record<DeviceState, string>;

/** 设备状态筛选选项 */
export const stateOptions = Object.entries(stateLabels).map(
  ([value, label]) => ({
    label,
    value: value as DeviceState,
  })
);

/** 库存状态筛选选项 */
export const stockStateOptions = Object.entries(stockStateLabels).map(
  ([value, label]) => ({
    label,
    value: value as DeviceStockState,
  })
);

/** 销售状态筛选选项 */
export const saleStateOptions = Object.entries(saleStateLabels).map(
  ([value, label]) => ({
    label,
    value: value as DeviceSaleState,
  })
);

/** 异常状态筛选选项 */
export const abnormalStateOptions = Object.entries(abnormalStateLabels).map(
  ([value, label]) => ({
    label,
    value: value as DeviceAbnormalState,
  })
);
