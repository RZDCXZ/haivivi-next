"use server";

import { makeAction } from "@repo/lib/action";
import { deleteNotification } from "@repo/services/haivivi";
import { revalidatePath } from "next/cache";

import { sitemap } from "@/sitemap";

const revalidate = () => revalidatePath(sitemap.settings.notifications());

export const deleteNotificationAction = makeAction(async (id: string) => {
  const result = await deleteNotification(id);
  revalidate();
  return result;
});
