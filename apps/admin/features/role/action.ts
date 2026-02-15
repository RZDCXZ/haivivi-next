"use server";

import { listRoles } from "@repo/services/haivivi";

export async function listRolesAction() {
  return await listRoles();
}
