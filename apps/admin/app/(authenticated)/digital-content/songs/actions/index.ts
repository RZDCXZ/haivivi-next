"use server";

import { createSong, deleteSong, updateSong } from "@repo/services/haivivi";
import { revalidatePath } from "next/cache";

import { sitemap } from "@/sitemap";
import { songSchema } from "../schema";

/** Server Action 返回结果类型 */
export type ActionResult = {
  success: boolean;
  error?: string;
};

// ============================================
// Song Actions
// ============================================

export async function createSongAction(
  formData: FormData
): Promise<ActionResult> {
  const rawData = {
    title: formData.get("title"),
    tags: formData.getAll("tags"),
    author: formData.get("author"),
    status: formData.get("status"),
  };

  const result = songSchema.safeParse(rawData);
  if (!result.success) {
    return { success: false, error: result.error.issues[0].message };
  }

  try {
    await createSong(result.data);
    revalidatePath(sitemap.digitalContent.songs());
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "创建失败",
    };
  }
}

export async function updateSongAction(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  const rawData = {
    title: formData.get("title"),
    tags: formData.getAll("tags"),
    author: formData.get("author"),
    status: formData.get("status"),
  };

  const result = songSchema.safeParse(rawData);
  if (!result.success) {
    return { success: false, error: result.error.issues[0].message };
  }

  try {
    await updateSong(id, result.data);
    revalidatePath(sitemap.digitalContent.songs());
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "更新失败",
    };
  }
}

export async function deleteSongAction(id: string): Promise<ActionResult> {
  try {
    await deleteSong(id);
    revalidatePath(sitemap.digitalContent.songs());
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "删除失败",
    };
  }
}
