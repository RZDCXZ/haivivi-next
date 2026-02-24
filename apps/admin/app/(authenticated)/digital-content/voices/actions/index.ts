"use server";

import { db } from "@repo/db";
import {
  createVoice,
  deleteVoice,
  getVoice,
  updateVoice,
} from "@repo/services/haivivi";
import { revalidatePath } from "next/cache";

import { VOICES_PATH } from "../constants";
import {
  createVoiceSchema,
  deleteVoiceSchema,
  moveVoiceSchema,
  togglePublishedSchema,
  updateVoiceSchema,
} from "../schema";

/** Server Action 返回结果类型 */
export type ActionResult = {
  success: boolean;
  error?: string;
};

function toActionError(error: unknown, fallback: string) {
  if (error instanceof Error) {
    return error.message;
  }
  return fallback;
}

// ============================================
// Voice Actions
// ============================================

export async function createVoiceAction(
  formData: FormData
): Promise<ActionResult> {
  const rawData = {
    name: formData.get("name"),
    avatar: formData.get("avatar"),
    voicer: formData.get("voicer"),
    parameter: formData.get("parameter"),
    showcase: formData.get("showcase"),
    showcaseAudio: formData.get("showcaseAudio"),
    authorName: formData.get("authorName"),
    authorAvatarUrl: formData.get("authorAvatarUrl"),
    originalVoice: formData.get("originalVoice"),
    externalModelId: formData.get("externalModelId"),
    characterId: formData.get("characterId"),
    ttsModelId: formData.get("ttsModelId"),
    published: formData.get("published"),
  };

  const result = createVoiceSchema.safeParse(rawData);
  if (!result.success) {
    return { success: false, error: result.error.issues[0].message };
  }

  try {
    await createVoice(result.data);
    revalidatePath(VOICES_PATH);
    return { success: true };
  } catch (error) {
    return { success: false, error: toActionError(error, "创建失败") };
  }
}

export async function updateVoiceAction(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  const rawData = {
    id,
    name: formData.get("name"),
    avatar: formData.get("avatar"),
    voicer: formData.get("voicer"),
    parameter: formData.get("parameter"),
    showcase: formData.get("showcase"),
    showcaseAudio: formData.get("showcaseAudio"),
    authorName: formData.get("authorName"),
    authorAvatarUrl: formData.get("authorAvatarUrl"),
    originalVoice: formData.get("originalVoice"),
    externalModelId: formData.get("externalModelId"),
    characterId: formData.get("characterId"),
    ttsModelId: formData.get("ttsModelId"),
    published: formData.get("published"),
  };

  const result = updateVoiceSchema.safeParse(rawData);
  if (!result.success) {
    return { success: false, error: result.error.issues[0].message };
  }

  try {
    const { id: voiceId, ...data } = result.data;
    await updateVoice(voiceId, data);
    revalidatePath(VOICES_PATH);
    return { success: true };
  } catch (error) {
    return { success: false, error: toActionError(error, "更新失败") };
  }
}

export async function deleteVoiceAction(id: string): Promise<ActionResult> {
  const result = deleteVoiceSchema.safeParse({ id });
  if (!result.success) {
    return { success: false, error: result.error.issues[0].message };
  }

  try {
    await deleteVoice(result.data.id);
    revalidatePath(VOICES_PATH);
    return { success: true };
  } catch (error) {
    return { success: false, error: toActionError(error, "删除失败") };
  }
}

export async function togglePublishedAction(
  id: string,
  published: boolean
): Promise<ActionResult> {
  const result = togglePublishedSchema.safeParse({ id, published });
  if (!result.success) {
    return { success: false, error: result.error.issues[0].message };
  }

  try {
    await updateVoice(result.data.id, { published: result.data.published });
    revalidatePath(VOICES_PATH);
    return { success: true };
  } catch (error) {
    return { success: false, error: toActionError(error, "操作失败") };
  }
}

export async function moveVoiceAction(
  id: string,
  action: "top" | "up" | "down" | "bottom"
): Promise<ActionResult> {
  const result = moveVoiceSchema.safeParse({ id, action });
  if (!result.success) {
    return { success: false, error: result.error.issues[0].message };
  }

  try {
    const voice = await getVoice(result.data.id);
    if (!voice) {
      return { success: false, error: "声音不存在" };
    }

    if (result.data.action === "up") {
      await updateVoice(voice.id, { displayOrder: voice.displayOrder + 1 });
    } else if (result.data.action === "down") {
      await updateVoice(voice.id, { displayOrder: voice.displayOrder - 1 });
    } else if (result.data.action === "top") {
      const agg = await db.voice.aggregate({ _max: { displayOrder: true } });
      const next = (agg._max.displayOrder ?? 0) + 1;
      await updateVoice(voice.id, { displayOrder: next });
    } else {
      const agg = await db.voice.aggregate({ _min: { displayOrder: true } });
      const next = (agg._min.displayOrder ?? 0) - 1;
      await updateVoice(voice.id, { displayOrder: next });
    }

    revalidatePath(VOICES_PATH);
    return { success: true };
  } catch (error) {
    return { success: false, error: toActionError(error, "移动失败") };
  }
}
