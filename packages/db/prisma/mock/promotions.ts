/**
 * 促销 Mock 数据
 *
 * - 固定 ID，支持幂等 upsert
 * - 覆盖会员时长 / 小塑像两种类型
 * - 覆盖 ordinary / founder / pioneer 三种 GTM 标签
 */

import type { Prisma } from "../../generated/client";

/** Mock 数据要求 id 必填，确保固定 ID 幂等 */
type PromotionSeed = Prisma.PromotionUncheckedCreateInput & { id: string };

export const mockPromotions: PromotionSeed[] = [
  // ---- 会员时长类型 ----
  {
    id: "mock_promotion_01",
    name: "新用户注册礼",
    type: "membership_duration",
    quantity: 3,
    gtmTag: "ordinary",
  },
  {
    id: "mock_promotion_02",
    name: "春季特惠活动",
    type: "membership_duration",
    quantity: 36,
    gtmTag: "ordinary",
  },
  {
    id: "mock_promotion_03",
    name: "创始人专属福利",
    type: "membership_duration",
    quantity: 999,
    gtmTag: "founder",
  },
  {
    id: "mock_promotion_04",
    name: "先锋计划奖励",
    type: "membership_duration",
    quantity: 36,
    gtmTag: "pioneer",
  },
  {
    id: "mock_promotion_05",
    name: "年度会员续费奖励",
    type: "membership_duration",
    quantity: 12,
    gtmTag: "ordinary",
  },
  {
    id: "mock_promotion_06",
    name: "邀请好友返利",
    type: "membership_duration",
    quantity: 7,
    gtmTag: "pioneer",
  },
  {
    id: "mock_promotion_07",
    name: "创始人年度福利",
    type: "membership_duration",
    quantity: 365,
    gtmTag: "founder",
  },
  {
    id: "mock_promotion_08",
    name: "节日限时特惠",
    type: "membership_duration",
    quantity: 30,
    gtmTag: "ordinary",
  },
  {
    id: "mock_promotion_09",
    name: "先锋会员专享",
    type: "membership_duration",
    quantity: 90,
    gtmTag: "pioneer",
  },
  // ---- 小塑像类型 ----
  {
    id: "mock_promotion_10",
    name: "集卡活动 - 小贝",
    type: "figurine",
    figurineId: "mock_figurine_01",
    quantity: 1,
  },
  {
    id: "mock_promotion_11",
    name: "限量版小乐套装",
    type: "figurine",
    figurineId: "mock_figurine_02",
    quantity: 2,
  },
  {
    id: "mock_promotion_12",
    name: "小星三连抽",
    type: "figurine",
    figurineId: "mock_figurine_03",
    quantity: 3,
  },
  {
    id: "mock_promotion_13",
    name: "小萌限定礼包",
    type: "figurine",
    figurineId: "mock_figurine_04",
    quantity: 1,
  },
];
