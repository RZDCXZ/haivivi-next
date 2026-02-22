"use server";

import { deleteNotification } from "@repo/services/haivivi";
import { revalidatePath } from "next/cache";

import { createAction } from "@/lib/action";
import { sitemap } from "@/sitemap";

const revalidate = () => revalidatePath(sitemap.settings.notifications());

export const deleteNotificationAction = createAction(async (id: string) => {
  const result = await deleteNotification(id);
  revalidate();
  return result;
});
