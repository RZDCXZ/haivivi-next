/**
 * 角色触发器 Mock 数据
 *
 * - 简化模型，仅含 id + name + characterId
 * - 与 Character 为多对一关联
 */

import type { Prisma } from "../../generated/client";

type CharacterTriggerSeed = Prisma.CharacterTriggerUncheckedCreateInput & {
  id: string;
};

export const mockCharacterTriggers: CharacterTriggerSeed[] = [
  {
    id: "mock_trigger_01",
    name: "打招呼",
    characterId: "mock_character_01",
  },
  {
    id: "mock_trigger_02",
    name: "讲故事",
    characterId: "mock_character_01",
  },
  {
    id: "mock_trigger_03",
    name: "唱儿歌",
    characterId: "mock_character_01",
  },
  {
    id: "mock_trigger_04",
    name: "辩论开场",
    characterId: "mock_character_02",
  },
  {
    id: "mock_trigger_05",
    name: "打招呼",
    characterId: "mock_character_03",
  },
  {
    id: "mock_trigger_06",
    name: "冒险任务",
    characterId: "mock_character_03",
  },
  {
    id: "mock_trigger_07",
    name: "财运祝福",
    characterId: "mock_character_04",
  },
  {
    id: "mock_trigger_08",
    name: "晚安故事",
    characterId: "mock_character_05",
  },
  {
    id: "mock_trigger_09",
    name: "晚安故事",
    characterId: "mock_character_06",
  },
  {
    id: "mock_trigger_10",
    name: "早安问候",
    characterId: "mock_character_06",
  },
];
