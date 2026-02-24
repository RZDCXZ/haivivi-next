"use server";

import {
  deletePodcast,
  getPodcastCharacters,
  type UpdatePodcastInput,
  updatePodcast,
} from "@repo/services/haivivi";
import { revalidatePath } from "next/cache";

import { createAction } from "@/lib/action";
import { sitemap } from "@/sitemap";

const revalidate = () => revalidatePath(sitemap.digitalContent.podcasts());

export const updatePodcastAction = createAction(
  async (id: string, data: UpdatePodcastInput) => {
    const result = await updatePodcast(id, data);
    revalidate();
    return result;
  }
);

export const getPodcastCharactersAction = createAction(
  async (id: string) => await getPodcastCharacters(id)
);

export const deletePodcastAction = createAction(async (id: string) => {
  const result = await deletePodcast(id);
  revalidate();
  return result;
});
