import type { Query } from "../../types";
import type { Campaign } from "../campaign";
import type { Device } from "../device/types";

/* -------------------------------------------------------------------------------------------------
 * DeviceGiftCard 设备礼品卡 - 实体与入参
 * -----------------------------------------------------------------------------------------------*/

/** 设备礼品卡实体 */
export type DeviceGiftCard = {
  id: string;
  /** 礼品卡 CODE */
  code: string;
  /** 生产批次（YYYYWW） */
  mfrWeek: string;
  /** 兑换截止日期 */
  expireAt: Date;
  /** 备注 */
  remark?: string | null;
  /** 制造商 */
  mfr: string;
  /** 销售渠道 */
  seller: string;
  /** 兑换时间 */
  useAt?: Date | null;
  /** 兑换设备 */
  device?: Device;
  /** 关联促销 */
  campaign: Campaign;
  /** 关联用户 */
  user?: {
    id: string;
    name: string;
  };
  /** 创建时间 */
  createdAt: Date;
  /** 更新时间 */
  updatedAt: Date;
};

/** 创建设备礼品卡入参 */
export type CreateDeviceGiftCardInput = Omit<
  DeviceGiftCard,
  "id" | "createdAt" | "updatedAt" | "campaign" | "user" | "device"
> & {
  campaignId: string;
  userId?: string;
  deviceId?: string;
};

/** 更新设备礼品卡入参 */
export type UpdateDeviceGiftCardInput = Partial<CreateDeviceGiftCardInput>;

/* -------------------------------------------------------------------------------------------------
 * DeviceGiftCard 设备礼品卡 - 查询
 * -----------------------------------------------------------------------------------------------*/

/** 设备礼品卡筛选条件 */
export type DeviceGiftCardFilter = {
  /** 关键词（CODE / 生产批次） */
  q?: string;
  /** CODE 精确匹配 */
  code?: string;
  /** 生产批次 */
  mfrWeek?: string;
  /** 备注 */
  remark?: string;
  /** 兑换设备 SN */
  sn?: string;
  /** 促销活动 */
  campaignId?: string[];
  /** 制造商 */
  mfr?: string[];
  /** 销售渠道 */
  seller?: string[];
  /** 截止时间范围 */
  expireAt?: [Date, Date];
  /** 创建时间 */
  createdAt?: [Date, Date];
};

/** 设备礼品卡列表查询参数 */
export type ListDeviceGiftCardsQuery = Query<DeviceGiftCardFilter>;

/** 设备礼品卡可聚合字段 */
export type DeviceGiftCardGroupField = "campaignId" | "mfr" | "seller";

/** 设备礼品卡聚合结果 */
export type DeviceGiftCardGroupResult<F extends DeviceGiftCardGroupField> = {
  [K in F]: K extends keyof DeviceGiftCard ? DeviceGiftCard[K] : string;
} & {
  count: number;
};
