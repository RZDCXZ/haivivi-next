"use client";

import useSWR from "swr";

import { listAllPodcastsAction } from "./action";

export function useAllPodcasts() {
  return useSWR("podcasts/options", () => listAllPodcastsAction());
}
