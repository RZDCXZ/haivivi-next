"use client";

import useSWR from "swr";

import { listAllAlbumsAction } from "./action";

export function useAllAlbums() {
  return useSWR("albums/options", () => listAllAlbumsAction());
}
