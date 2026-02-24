"use server";

import { listAllPodcasts } from "@repo/services/haivivi";

export async function listAllPodcastsAction() {
  return await listAllPodcasts();
}
