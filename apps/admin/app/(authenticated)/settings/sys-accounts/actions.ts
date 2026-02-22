"use server";

import {
  deleteUser,
  updatePassword,
  updateUser,
} from "@repo/services/auth/user";
import { revalidatePath } from "next/cache";

import { createAction } from "@/lib/action";
import { sitemap } from "@/sitemap";

const revalidate = () => revalidatePath(sitemap.settings.sysAccounts());

export const deleteUserAction = createAction(async (id: string) => {
  await deleteUser(id);
  revalidate();
});

export const updateUserAction = createAction(
  async (id: string, dto: { active?: boolean }) => {
    const result = await updateUser(id, dto);
    revalidate();
    return result;
  }
);

export const resetPasswordAction = createAction(async (id: string) => {
  await updatePassword(id, "Haivivi@2025");
  revalidate();
});
