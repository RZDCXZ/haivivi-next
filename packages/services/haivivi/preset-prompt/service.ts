import { db } from "@repo/db";

import type {
  CreatePresetPromptInput,
  ListPresetPromptsQuery,
  PresetPrompt,
  PresetPromptFilter,
  UpdatePresetPromptInput,
} from "./types";

/**
 * PresetPrompt 服务函数
 *
 * 服务层只负责数据库操作，输入验证由业务层（Actions）处理
 */

const buildWhereClause = ({ q, ...rest }: PresetPromptFilter) => ({
  ...rest,
  ...(q && {
    title: { contains: q, mode: "insensitive" as const },
  }),
});

/** 获取预设提示词列表 */
export async function listPresetPrompts(
  query: ListPresetPromptsQuery = {}
): Promise<PresetPrompt[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  const prompts = await db.presetPrompt.findMany({
    where: buildWhereClause(filter),
    orderBy: [{ createdAt: "desc" }, { id: "asc" }],
    skip,
    take: size,
  });

  return prompts;
}

/** 获取预设提示词列表总数 */
export async function countPresetPrompts(
  filter: PresetPromptFilter = {}
): Promise<number> {
  return await db.presetPrompt.count({
    where: buildWhereClause(filter),
  });
}

/** 获取单个预设提示词 */
export async function getPresetPrompt(
  id: string
): Promise<PresetPrompt | null> {
  const prompt = await db.presetPrompt.findUnique({
    where: { id },
  });

  return prompt;
}

/** 创建预设提示词 */
export async function createPresetPrompt(
  data: CreatePresetPromptInput
): Promise<PresetPrompt> {
  const prompt = await db.presetPrompt.create({ data });

  return prompt;
}

/** 更新预设提示词 */
export async function updatePresetPrompt(
  id: string,
  data: UpdatePresetPromptInput
): Promise<PresetPrompt> {
  const prompt = await db.presetPrompt.update({
    where: { id },
    data,
  });

  return prompt;
}

/** 删除预设提示词 */
export async function deletePresetPrompt(id: string): Promise<PresetPrompt> {
  const prompt = await db.presetPrompt.delete({
    where: { id },
  });

  return prompt;
}
