"use server";

import { listAllRoles } from "@repo/services/haivivi";

export async function listAllRolesAction() {
  return await listAllRoles();
}
