/**
 * 用户 Mock 数据
 *
 * - 固定 ID，支持幂等 seeding
 */

import type { Prisma } from "../../generated/client";

type UserSeed = Prisma.UserCreateManyInput & { id: string };

export const mockUsers: UserSeed[] = [
  { id: "mock_user_01", name: "小明" },
  { id: "mock_user_02", name: "小红" },
  { id: "mock_user_03", name: "小刚" },
  { id: "mock_user_04", name: "小美" },
];
