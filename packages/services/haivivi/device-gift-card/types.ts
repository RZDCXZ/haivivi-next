import type { Campaign } from "@repo/db";

import type { Query } from "../../types";
import type { Device } from "../device/types";

/* -------------------------------------------------------------------------------------------------
 * DeviceGiftCard 设备礼品卡 - 实体与入参
 *
 * 手写类型：DeviceGiftCard 内嵌了 Campaign（含 figurine select）和
 * Device（含 virtualDevice），通过 toDeviceGiftCard() 转换。
 * -----------------------------------------------------------------------------------------------*/

/** Campaign with figurine info selected by deviceGiftCardInclude */
type CampaignWithFigurine = Campaign & {
  figurine: { id: string; name: string; avatar: string | null } | null;
};

/** 设备礼品卡实体 */
export type DeviceGiftCard = {
  id: string;
  code: string;
  mfrWeek: string;
  expireAt: Date;
  remark?: string | null;
  mfr: string;
  seller: string;
  useAt?: Date | null;
  device?: Device;
  campaign: CampaignWithFigurine;
  user?: { id: string; name: string };
  createdAt: Date;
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
 * DeviceGiftCard 设备礼品卡 - 查询 / 聚合
 * -----------------------------------------------------------------------------------------------*/

/** 设备礼品卡筛选条件 */
export type DeviceGiftCardFilter = {
  q?: string;
  code?: string;
  mfrWeek?: string;
  remark?: string;
  sn?: string;
  campaignId?: string[];
  mfr?: string[];
  seller?: string[];
  expireAt?: [Date, Date];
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
