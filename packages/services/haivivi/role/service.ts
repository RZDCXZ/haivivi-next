import { db } from "@repo/db";

import type { Role } from "./types";

/** 获取所有角色（用于筛选选项） */
export async function listAllRoles(): Promise<Role[]> {
  return await db.role.findMany({
    orderBy: { name: "asc" },
  });
}
