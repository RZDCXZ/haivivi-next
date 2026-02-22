import type {
  DeviceAbnormalState as DbDeviceAbnormalState,
  DeviceSaleState as DbDeviceSaleState,
  DeviceState as DbDeviceState,
  DeviceStockState as DbDeviceStockState,
} from "@repo/db";

import type { Query } from "../../types";
import type { VirtualDevice } from "../virtual-device";

export type DeviceState = DbDeviceState;
export type DeviceAbnormalState = DbDeviceAbnormalState;
export type DeviceSaleState = DbDeviceSaleState;
export type DeviceStockState = DbDeviceStockState;

/* -------------------------------------------------------------------------------------------------
 * Device 设备 - 实体与入参
 * -----------------------------------------------------------------------------------------------*/

/** 设备实体 */
export type Device = {
  id: string;
  /** SN */
  sn: string;
  /** SKU */
  sku: string;
  /** 设备型号 */
  model: string;
  /** 设备 EID */
  eid: string;
  /** 制造商 ID */
  mfr: string;
  /** 销售渠道 ID */
  seller: string;
  /** 生产批次 */
  mfrWeek: string;
  /** 保修期（天） */
  guaranteeDays: number;
  /** 销售状态 */
  saleState: DeviceSaleState;
  /** 库存状态 */
  stockState: DeviceStockState;
  /** 订单号 */
  salesOrderNo: string;
  /** 激活 IP */
  activateIp?: string | null;
  /** 激活城市 */
  activateCity?: string | null;
  /** 激活时间 */
  activeAt?: Date | null;
  /** 设备状态 */
  state: DeviceState;
  /** 上次链接时间 */
  lastSeenAt?: Date | null;
  /** 销毁时间 */
  destroyAt?: Date | null;
  /** 异常状态 */
  abnormalState?: DeviceAbnormalState;
  /** IMEI */
  imei: string;
  /** 关联记忆体 ID */
  virtualDevice?: VirtualDevice;
  /** 创建时间 */
  createdAt: Date;
  /** 更新时间 */
  updatedAt: Date;
};

/** 创建设备入参 */
export type CreateDeviceInput = Omit<
  Device,
  "id" | "createdAt" | "updatedAt" | "virtualDevice"
> & {
  virtualDeviceId?: string;
};

/** 更新设备入参 */
export type UpdateDeviceInput = Partial<CreateDeviceInput>;

/* -------------------------------------------------------------------------------------------------
 * Device 设备 - 查询
 * -----------------------------------------------------------------------------------------------*/

/** 设备筛选条件 */
export type DeviceFilter = {
  /** 关键词（SN / 订单号） */
  q?: string;
  /** SKU */
  sku?: string;
  /** 设备状态 */
  state?: DeviceState[];
  /** SN */
  sn?: string;
  /** 制造商 */
  mfr?: string[];
  /** 销售渠道 */
  seller?: string[];
  /** 激活城市 */
  activateCity?: string[];
  /** 激活时间 */
  activeAt?: [Date, Date];
  /** 订单号 */
  salesOrderNo?: string;
  /** 库存状态 */
  stockState?: DeviceStockState[];
  /** IMEI */
  imei?: string;
  /** 销售状态 */
  saleState?: DeviceSaleState[];
};

/** 设备列表查询参数 */
export type ListDevicesQuery = Query<DeviceFilter>;

/** 设备可聚合字段 */
export type DeviceGroupField = "mfr" | "seller" | "state";

/** 设备聚合结果 */
export type DeviceGroupResult<F extends DeviceGroupField> = Pick<Device, F> & {
  count: number;
};
