import { z } from "zod";

/**
 * 声音模块 Schema
 *
 * - 列表页：用于 DataTable 与 URL 同步（分页/搜索/筛选）
 * - Actions：用于 Server Actions 输入校验
 */
export const searchSchema = z.object({
  page: z.coerce.number().default(0),
  size: z.coerce.number().default(10),
  q: z.string().optional(),
  published: z.preprocess((val) => {
    if (val === null || val === undefined || val === "") {
      return;
    }
    if (typeof val === "boolean") {
      return val;
    }
    const s = String(val).toLowerCase();
    if (s === "true") {
      return true;
    }
    if (s === "false") {
      return false;
    }
    return val;
  }, z.boolean().optional()),
  characterId: z.union([z.string(), z.array(z.string())]).optional(),
});

/** 创建声音 */
export const createVoiceSchema = z.object({
  name: z.string().min(1, "名称不能为空"),
  avatar: z.string().optional(),
  voicer: z.string().optional(),
  parameter: z.string().optional(),
  showcase: z.string().min(1, "演示文案不能为空"),
  showcaseAudio: z.string().optional(),
  authorName: z.string().optional(),
  authorAvatarUrl: z.string().optional(),
  originalAudio: z.string().min(1, "原始音频不能为空"),
  externalModelId: z.string().optional(),
  characterId: z.string().optional(),
  ttsModelId: z.string().optional(),
  published: z.boolean().default(false),
});

/** 更新声音 */
export const updateVoiceSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "名称不能为空"),
  avatar: z.string().optional(),
  voicer: z.string().optional(),
  parameter: z.string().optional(),
  showcase: z.string().min(1, "演示文案不能为空"),
  showcaseAudio: z.string().optional(),
  authorName: z.string().optional(),
  authorAvatarUrl: z.string().optional(),
  originalAudio: z.string().min(1, "原始音频不能为空"),
  externalModelId: z.string().optional(),
  characterId: z.string().optional(),
  ttsModelId: z.string().optional(),
  published: z.boolean().default(false),
});

/** 删除声音 */
export const deleteVoiceSchema = z.object({
  id: z.string(),
});

/** 上/下架 */
export const togglePublishedSchema = z.object({
  id: z.string(),
  published: z.boolean(),
});

/** 排序移动 */
export const moveVoiceSchema = z.object({
  id: z.string(),
  action: z.enum(["top", "up", "down", "bottom"]),
});
