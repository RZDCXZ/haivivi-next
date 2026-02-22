"use server";

import {
  createPresetPrompt,
  deletePresetPrompt,
  updatePresetPrompt,
} from "@repo/services/haivivi";
import { revalidatePath } from "next/cache";
import type { z } from "zod";

import { createAction } from "@/lib/action";
import { sitemap } from "@/sitemap";
import type { promptSchema } from "../schema";

type PromptInput = z.infer<typeof promptSchema>;

const revalidate = () => revalidatePath(sitemap.digitalContent.presetPrompts());

export const createPromptAction = createAction(async (data: PromptInput) => {
  const result = await createPresetPrompt(data);
  revalidate();
  return result;
});

export const updatePromptAction = createAction(
  async (id: string, data: PromptInput) => {
    const result = await updatePresetPrompt(id, data);
    revalidate();
    return result;
  }
);

export const deletePromptAction = createAction(async (id: string) => {
  const result = await deletePresetPrompt(id);
  revalidate();
  return result;
});
