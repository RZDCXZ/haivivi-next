"use server";

import { makeAction } from "@repo/lib/action";
import {
  type CreateSongInput,
  createSong,
  deleteSong,
  type UpdateSongInput,
  updateSong,
} from "@repo/services/haivivi";
import { revalidatePath } from "next/cache";

import { sitemap } from "@/sitemap";

const revalidate = () => revalidatePath(sitemap.digitalContent.songs());

export const createSongAction = makeAction(async (data: CreateSongInput) => {
  const result = await createSong(data);
  revalidate();
  return result;
});

export const updateSongAction = makeAction(
  async (id: string, data: UpdateSongInput) => {
    const result = await updateSong(id, data);
    revalidate();
    return result;
  }
);

export const deleteSongAction = makeAction(async (id: string) => {
  const result = await deleteSong(id);
  revalidate();
  return result;
});
