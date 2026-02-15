"use server";

import { makeAction } from "@repo/lib/action";
import {
  createPresetPrompt,
  deletePresetPrompt,
  updatePresetPrompt,
} from "@repo/services/haivivi";
import { revalidatePath } from "next/cache";
import type { z } from "zod";

import { sitemap } from "@/sitemap";
import type { promptSchema } from "../schema";

type PromptInput = z.infer<typeof promptSchema>;

const revalidate = () => revalidatePath(sitemap.digitalContent.presetPrompts());

export const createPromptAction = makeAction(async (data: PromptInput) => {
  const result = await createPresetPrompt(data);
  revalidate();
  return result;
});

export const updatePromptAction = makeAction(
  async (id: string, data: PromptInput) => {
    const result = await updatePresetPrompt(id, data);
    revalidate();
    return result;
  }
);

export const deletePromptAction = makeAction(async (id: string) => {
  const result = await deletePresetPrompt(id);
  revalidate();
  return result;
});
