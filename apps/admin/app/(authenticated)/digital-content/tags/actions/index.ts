"use server";

import { makeAction } from "@repo/lib/action";
import { createTag, deleteTag, updateTag } from "@repo/services/haivivi";
import { revalidatePath } from "next/cache";
import type { z } from "zod";

import { sitemap } from "@/sitemap";
import type { tagSchema } from "../schema";

type TagInput = z.infer<typeof tagSchema>;

const revalidate = () => revalidatePath(sitemap.digitalContent.tags());

export const createTagAction = makeAction(async (data: TagInput) => {
  const result = await createTag(data);
  revalidate();
  return result;
});

export const updateTagAction = makeAction(
  async (id: string, data: TagInput) => {
    const result = await updateTag(id, data);
    revalidate();
    return result;
  }
);

export const deleteTagAction = makeAction(async (id: string) => {
  const result = await deleteTag(id);
  revalidate();
  return result;
});
