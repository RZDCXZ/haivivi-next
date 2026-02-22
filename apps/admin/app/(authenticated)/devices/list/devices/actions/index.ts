"use server";

import { makeAction } from "@repo/lib/action";
import { deleteDevice } from "@repo/services/haivivi";
import { revalidatePath } from "next/cache";

import { sitemap } from "@/sitemap";

const revalidate = () => revalidatePath(sitemap.devices.listDevices());

export const deleteDeviceAction = makeAction(async (id: string) => {
  const result = await deleteDevice(id);
  revalidate();
  return result;
});
