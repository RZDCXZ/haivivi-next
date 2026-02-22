"use server";

import { makeAction } from "@repo/lib/action";
import {
  deleteUser,
  updatePassword,
  updateUser,
} from "@repo/services/auth/user";
import { revalidatePath } from "next/cache";

import { sitemap } from "@/sitemap";

const revalidate = () => revalidatePath(sitemap.settings.sysAccounts());

export const deleteUserAction = makeAction(async (id: string) => {
  await deleteUser(id);
  revalidate();
});

export const updateUserAction = makeAction(
  async (id: string, dto: { active?: boolean }) => {
    const result = await updateUser(id, dto);
    revalidate();
    return result;
  }
);

export const resetPasswordAction = makeAction(async (id: string) => {
  await updatePassword(id, "Haivivi@2025");
  revalidate();
});
