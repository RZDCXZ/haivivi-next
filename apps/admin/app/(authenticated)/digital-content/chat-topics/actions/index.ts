"use server";

import { makeAction } from "@repo/lib/action";
import {
  deleteChatTopic,
  type UpdateChatTopicInput,
  updateChatTopic,
} from "@repo/services/haivivi";
import { revalidatePath } from "next/cache";

import { sitemap } from "@/sitemap";

export const deleteChatTopicAction = makeAction(async (id: string) => {
  const result = await deleteChatTopic(id);
  revalidatePath(sitemap.digitalContent.chatTopics());
  return result;
});

export const updateChatTopicAction = makeAction(
  async (id: string, data: UpdateChatTopicInput) => {
    const result = await updateChatTopic(id, data);
    revalidatePath(sitemap.digitalContent.chatTopics());
    return result;
  }
);
