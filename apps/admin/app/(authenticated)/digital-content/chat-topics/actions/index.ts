"use server";

import { deleteChatTopic } from "@repo/services/haivivi";
import { revalidatePath } from "next/cache";

import { CHAT_TOPICS_PATH } from "../constants";

/** Server Action 返回结果类型 */
export type ActionResult = {
  success: boolean;
  error?: string;
};

export async function deleteChatTopicAction(id: string): Promise<ActionResult> {
  try {
    await deleteChatTopic(id);
    revalidatePath(CHAT_TOPICS_PATH);
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "删除失败",
    };
  }
}
