import { db, type Prisma } from "@repo/db";

import type {
  CreatePresetPromptInput,
  ListPresetPromptsQuery,
  PresetPrompt,
  PresetPromptFilter,
  UpdatePresetPromptInput,
} from "./types";

/**
 * 预设提示词服务
 *
 * CRUD 与分页列表，仅做数据访问，入参校验由上层（Actions）负责。
 */

function buildWhereClause(
  filter: PresetPromptFilter
): Prisma.PresetPromptWhereInput {
  const { q, ...rest } = filter;
  return {
    ...rest,
    ...(q && {
      title: { contains: q, mode: "insensitive" as const },
    }),
  };
}

/** 分页查询预设提示词列表 */
export function listPresetPrompts(
  query: ListPresetPromptsQuery = {}
): Promise<PresetPrompt[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  return db.presetPrompt.findMany({
    where: buildWhereClause(filter),
    orderBy: { createdAt: "desc" },
    skip,
    take: size,
  });
}

/** 统计预设提示词总数 */
export function countPresetPrompts(
  filter: PresetPromptFilter = {}
): Promise<number> {
  return db.presetPrompt.count({
    where: buildWhereClause(filter),
  });
}

/** 按 ID 查询单个预设提示词 */
export function getPresetPrompt(id: string): Promise<PresetPrompt | null> {
  return db.presetPrompt.findUnique({ where: { id } });
}

/** 创建预设提示词 */
export function createPresetPrompt(
  data: CreatePresetPromptInput
): Promise<PresetPrompt> {
  return db.presetPrompt.create({ data });
}

/** 更新预设提示词 */
export function updatePresetPrompt(
  id: string,
  data: UpdatePresetPromptInput
): Promise<PresetPrompt> {
  return db.presetPrompt.update({ where: { id }, data });
}

/** 删除预设提示词 */
export function deletePresetPrompt(id: string): Promise<PresetPrompt> {
  return db.presetPrompt.delete({ where: { id } });
}
