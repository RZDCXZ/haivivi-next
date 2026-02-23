"use server";

import { createTag, deleteTag, getTagCharacters } from "@repo/services/haivivi";
import { revalidatePath } from "next/cache";
import type { z } from "zod";

import { createAction } from "@/lib/action";
import { sitemap } from "@/sitemap";
import type { tagSchema } from "../schema";

type TagInput = z.infer<typeof tagSchema>;

const revalidate = () => revalidatePath(sitemap.digitalContent.tags());

export const createTagAction = createAction(async (data: TagInput) => {
  const result = await createTag(data);
  revalidate();
  return result;
});

export const getTagCharactersAction = createAction(
  async (id: string) => await getTagCharacters(id)
);

export const deleteTagAction = createAction(async (id: string) => {
  const result = await deleteTag(id);
  revalidate();
  return result;
});
