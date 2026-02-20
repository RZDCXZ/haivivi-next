"use server";

import { makeAction } from "@repo/lib/action";
import {
  type CreateAudioTrackInput,
  createAudioTrack,
  deleteAudioTrack,
  type UpdateAudioTrackInput,
  updateAudioTrack,
} from "@repo/services/haivivi";
import { revalidatePath } from "next/cache";

import { sitemap } from "@/sitemap";

const revalidate = () => revalidatePath(sitemap.digitalContent.audioTracks());

export const createAudioTrackAction = makeAction(
  async (data: CreateAudioTrackInput) => {
    const result = await createAudioTrack(data);
    revalidate();
    return result;
  }
);

export const updateAudioTrackAction = makeAction(
  async (id: string, data: UpdateAudioTrackInput) => {
    const result = await updateAudioTrack(id, data);
    revalidate();
    return result;
  }
);

export const deleteAudioTrackAction = makeAction(async (id: string) => {
  const result = await deleteAudioTrack(id);
  revalidate();
  return result;
});
