"use server";

import { listAllChatTopics } from "@repo/services/haivivi";

export async function listAllChatTopicsAction() {
  return await listAllChatTopics();
}
