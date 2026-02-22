"use server";

import { deleteDevice } from "@repo/services/haivivi";
import { revalidatePath } from "next/cache";

import { createAction } from "@/lib/action";
import { sitemap } from "@/sitemap";

const revalidate = () => revalidatePath(sitemap.devices.listDevices());

export const deleteDeviceAction = createAction(async (id: string) => {
  const result = await deleteDevice(id);
  revalidate();
  return result;
});
