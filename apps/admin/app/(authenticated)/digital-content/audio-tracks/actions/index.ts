"use server";

import {
  type CreateAudioTrackInput,
  createAudioTrack,
  deleteAudioTrack,
  type UpdateAudioTrackInput,
  updateAudioTrack,
} from "@repo/services/haivivi";
import { revalidatePath } from "next/cache";

import { createAction } from "@/lib/action";
import { sitemap } from "@/sitemap";

const revalidate = () => revalidatePath(sitemap.digitalContent.audioTracks());

export const createAudioTrackAction = createAction(
  async (data: CreateAudioTrackInput) => {
    const result = await createAudioTrack(data);
    revalidate();
    return result;
  }
);

export const updateAudioTrackAction = createAction(
  async (id: string, data: UpdateAudioTrackInput) => {
    const result = await updateAudioTrack(id, data);
    revalidate();
    return result;
  }
);

export const deleteAudioTrackAction = createAction(async (id: string) => {
  const result = await deleteAudioTrack(id);
  revalidate();
  return result;
});
