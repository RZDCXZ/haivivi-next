"use client";

import useSWR from "swr";

import { listAllCharactersAction } from "./action";

export function useAllCharacters() {
  return useSWR("characters", () => listAllCharactersAction());
}
