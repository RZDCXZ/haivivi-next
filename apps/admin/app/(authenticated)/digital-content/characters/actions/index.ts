"use server";

import {
  deleteCharacter,
  type UpdateCharacterInput,
  updateCharacter,
} from "@repo/services/haivivi";
import { revalidatePath } from "next/cache";

import { createAction } from "@/lib/action";
import { sitemap } from "@/sitemap";

const revalidate = () => revalidatePath(sitemap.digitalContent.characters());

export const updateCharacterAction = createAction(
  async (id: string, data: UpdateCharacterInput) => {
    const result = await updateCharacter(id, data);
    revalidate();
    return result;
  }
);

export const deleteCharacterAction = createAction(async (id: string) => {
  const result = await deleteCharacter(id);
  revalidate();
  return result;
});
