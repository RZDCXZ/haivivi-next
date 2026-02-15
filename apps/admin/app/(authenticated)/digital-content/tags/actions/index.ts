"use server";

import { createTag, deleteTag, updateTag } from "@repo/services/haivivi";
import { revalidatePath } from "next/cache";

import { sitemap } from "@/sitemap";
import { createTagSchema, deleteTagSchema, updateTagSchema } from "../schema";

/** Server Action 返回结果类型 */
export type ActionResult = {
  success: boolean;
  error?: string;
};

// ============================================
// Tag Actions
// ============================================

export async function createTagAction(
  formData: FormData
): Promise<ActionResult> {
  const rawData = {
    name: formData.get("name"),
    color: formData.get("color"),
  };

  const result = createTagSchema.safeParse(rawData);
  if (!result.success) {
    return { success: false, error: result.error.issues[0].message };
  }

  try {
    await createTag(result.data);
    revalidatePath(sitemap.digitalContent.tags());
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "创建失败",
    };
  }
}

export async function updateTagAction(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  const rawData = {
    id,
    name: formData.get("name"),
    color: formData.get("color"),
  };

  const result = updateTagSchema.safeParse(rawData);
  if (!result.success) {
    return { success: false, error: result.error.issues[0].message };
  }

  try {
    const { id: tagId, ...data } = result.data;
    await updateTag(tagId, data);
    revalidatePath(sitemap.digitalContent.tags());
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "更新失败",
    };
  }
}

export async function deleteTagAction(id: string): Promise<ActionResult> {
  const result = deleteTagSchema.safeParse({ id });
  if (!result.success) {
    return { success: false, error: result.error.issues[0].message };
  }

  try {
    await deleteTag(result.data.id);
    revalidatePath(sitemap.digitalContent.tags());
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "删除失败",
    };
  }
}
