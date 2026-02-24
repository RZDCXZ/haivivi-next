"use client";

import useSWR from "swr";

import { listAllChatTopicsAction } from "./action";

export function useAllChatTopics() {
  return useSWR("chat-topics/options", () => listAllChatTopicsAction());
}
