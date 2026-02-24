/**
 * 产品系列 Mock 数据
 *
 * - 简化模型，仅含 id + name
 * - 与 Character 为多对多关联，关联在 seed 入口中通过 connect 建立
 */

import type { Prisma } from "../../generated/client";

type ProductSeriesSeed = Prisma.ProductSeriesCreateInput & { id: string };

export const mockProductSeries: ProductSeriesSeed[] = [
  { id: "mock_product_series_01", name: "马奔奔系列" },
  { id: "mock_product_series_02", name: "小贝系列" },
  { id: "mock_product_series_03", name: "奶龙系列" },
  { id: "mock_product_series_04", name: "财来娃系列" },
];

/** 产品系列 → 角色关联 */
export const productSeriesCharacterAssociations: {
  productSeriesId: string;
  characterIds: string[];
}[] = [
  {
    productSeriesId: "mock_product_series_01",
    characterIds: ["mock_character_01"],
  },
  {
    productSeriesId: "mock_product_series_02",
    characterIds: ["mock_character_06", "mock_character_05"],
  },
  {
    productSeriesId: "mock_product_series_03",
    characterIds: ["mock_character_03", "mock_character_01"],
  },
  {
    productSeriesId: "mock_product_series_04",
    characterIds: ["mock_character_04"],
  },
];
