/**
 * 标签 Mock 数据
 * - 固定 ID，支持幂等 upsert
 * - 共 20 条：节日、情感、主题、风格四大分类
 */

import type { Prisma } from "../../generated/client";

type TagSeed = Prisma.TagCreateInput & { id: string };

export const mockTags: TagSeed[] = [
  // 节日系列 (5条)
  { id: "mock_tag_01", name: "新春", color: "#FF3B30" },
  { id: "mock_tag_02", name: "福气", color: "#FF6B00" },
  { id: "mock_tag_03", name: "圣诞", color: "#34C759" },
  { id: "mock_tag_04", name: "万圣节", color: "#FF9500" },
  { id: "mock_tag_05", name: "情人节", color: "#FF2D92" },

  // 情感系列 (5条)
  { id: "mock_tag_06", name: "浪漫", color: "#FFB4E6" },
  { id: "mock_tag_07", name: "温馨", color: "#FFCC00" },
  { id: "mock_tag_08", name: "活力", color: "#FF3B30" },
  { id: "mock_tag_09", name: "神秘", color: "#5856D6" },
  { id: "mock_tag_10", name: "优雅", color: "#AF52DE" },

  // 主题系列 (5条)
  { id: "mock_tag_11", name: "魔法", color: "#5AC8FA" },
  { id: "mock_tag_12", name: "科技", color: "#007AFF" },
  { id: "mock_tag_13", name: "美食", color: "#FF9500" },
  { id: "mock_tag_14", name: "音乐", color: "#FF2D92" },
  { id: "mock_tag_15", name: "旅行", color: "#30D158" },

  // 风格系列 (5条)
  { id: "mock_tag_16", name: "可爱", color: "#FFB4C8" },
  { id: "mock_tag_17", name: "酷炫", color: "#1C1C1E" },
  { id: "mock_tag_18", name: "复古", color: "#996633" },
  { id: "mock_tag_19", name: "简约", color: "#8E8E93" },
  { id: "mock_tag_20", name: "梦幻", color: "#BF5AF2" },
];
