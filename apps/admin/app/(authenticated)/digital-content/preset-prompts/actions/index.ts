"use server";

import {
  createPresetPrompt,
  deletePresetPrompt,
  updatePresetPrompt,
} from "@repo/services/haivivi";
import { revalidatePath } from "next/cache";

import { sitemap } from "@/sitemap";
import {
  createPromptSchema,
  deletePromptSchema,
  updatePromptSchema,
} from "../schema";

/** Server Action 返回结果类型 */
export type ActionResult = {
  success: boolean;
  error?: string;
};

// ============================================
// PresetPrompt Actions
// ============================================

export async function createPrompt(formData: FormData): Promise<ActionResult> {
  const rawData = {
    title: formData.get("title"),
    content: formData.get("content"),
  };

  const result = createPromptSchema.safeParse(rawData);
  if (!result.success) {
    return { success: false, error: result.error.issues[0].message };
  }

  try {
    await createPresetPrompt(result.data);
    revalidatePath(sitemap.digitalContent.presetPrompts());
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "创建失败",
    };
  }
}

export async function updatePrompt(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  const rawData = {
    id,
    title: formData.get("title"),
    content: formData.get("content"),
  };

  const result = updatePromptSchema.safeParse(rawData);
  if (!result.success) {
    return { success: false, error: result.error.issues[0].message };
  }

  try {
    const { id: promptId, ...data } = result.data;
    await updatePresetPrompt(promptId, data);
    revalidatePath(sitemap.digitalContent.presetPrompts());
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "更新失败",
    };
  }
}

export async function deletePrompt(id: string): Promise<ActionResult> {
  const result = deletePromptSchema.safeParse({ id });
  if (!result.success) {
    return { success: false, error: result.error.issues[0].message };
  }

  try {
    await deletePresetPrompt(result.data.id);
    revalidatePath(sitemap.digitalContent.presetPrompts());
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "删除失败",
    };
  }
}
