"use server";

import { deleteDeviceGiftCard } from "@repo/services/haivivi";
import { revalidatePath } from "next/cache";

import { createAction } from "@/lib/action";
import { DEVICE_GIFT_CARDS_PATH } from "../constants";

const revalidate = () => revalidatePath(DEVICE_GIFT_CARDS_PATH);

export const deleteDeviceGiftCardAction = createAction(async (id: string) => {
  const result = await deleteDeviceGiftCard(id);
  revalidate();
  return result;
});
