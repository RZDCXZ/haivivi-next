"use server";

import {
  deleteChatTopic,
  type UpdateChatTopicInput,
  updateChatTopic,
} from "@repo/services/haivivi";
import { revalidatePath } from "next/cache";

import { createAction } from "@/lib/action";
import { sitemap } from "@/sitemap";

export const deleteChatTopicAction = createAction(async (id: string) => {
  const result = await deleteChatTopic(id);
  revalidatePath(sitemap.digitalContent.chatTopics());
  return result;
});

export const updateChatTopicAction = createAction(
  async (id: string, data: UpdateChatTopicInput) => {
    const result = await updateChatTopic(id, data);
    revalidatePath(sitemap.digitalContent.chatTopics());
    return result;
  }
);
