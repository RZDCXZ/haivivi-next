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
 *
 * 手写类型：Prisma Device 可空字段用 `?` 标记为可选，
 * virtualDevice 关联使用自定义 VirtualDevice（含 JSON child 解析），
 * 通过 toDevice() 转换。
 * -----------------------------------------------------------------------------------------------*/

/** 设备实体 */
export type Device = {
  id: string;
  sn: string;
  sku: string;
  model: string;
  eid: string;
  mfr: string;
  seller: string;
  mfrWeek: string;
  guaranteeDays: number;
  saleState: DeviceSaleState;
  stockState: DeviceStockState;
  salesOrderNo: string;
  activateIp?: string | null;
  activateCity?: string | null;
  activeAt?: Date | null;
  state: DeviceState;
  lastSeenAt?: Date | null;
  destroyAt?: Date | null;
  abnormalState?: DeviceAbnormalState;
  imei: string;
  virtualDevice?: VirtualDevice;
  createdAt: Date;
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
 * Device 设备 - 动态 Include / Options
 * -----------------------------------------------------------------------------------------------*/

/** 设备可包含的关联 */
export type DeviceInclude = {
  virtualDevice?: boolean;
};

/** listDevices / getDevice 共用的 options */
export type DevicesOptions = {
  include?: DeviceInclude;
};

/* -------------------------------------------------------------------------------------------------
 * Device 设备 - 查询 / 聚合
 * -----------------------------------------------------------------------------------------------*/

/** 设备筛选条件 */
export type DeviceFilter = {
  q?: string;
  sku?: string;
  state?: DeviceState[];
  sn?: string;
  mfr?: string[];
  seller?: string[];
  activateCity?: string[];
  activeAt?: [Date, Date];
  salesOrderNo?: string;
  stockState?: DeviceStockState[];
  imei?: string;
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
