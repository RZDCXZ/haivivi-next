/**
 * 角色 Mock 数据
 *
 * - 固定 ID，支持幂等 upsert
 * - 9 条数据，用于聊天主题关联
 */

import type { Prisma } from "../../generated/client";

/** Mock 数据要求 id 必填，确保固定 ID 幂等 */
type RoleSeed = Prisma.RoleCreateInput & { id: string };

export const mockRoles: RoleSeed[] = [
  {
    id: "mock_role_01",
    name: "小贝",
    avatar: "https://picsum.photos/seed/role01/200",
  },
  {
    id: "mock_role_02",
    name: "小智",
    avatar: "https://picsum.photos/seed/role02/200",
  },
  {
    id: "mock_role_03",
    name: "小美",
    avatar: "https://picsum.photos/seed/role03/200",
  },
  {
    id: "mock_role_04",
    name: "小乐",
    avatar: "https://picsum.photos/seed/role04/200",
  },
  {
    id: "mock_role_05",
    name: "小安",
    avatar: "https://picsum.photos/seed/role05/200",
  },
  {
    id: "mock_role_06",
    name: "小勇",
    avatar: "https://picsum.photos/seed/role06/200",
  },
  {
    id: "mock_role_07",
    name: "小音",
    avatar: "https://picsum.photos/seed/role07/200",
  },
  {
    id: "mock_role_08",
    name: "小林",
    avatar: "https://picsum.photos/seed/role08/200",
  },
  {
    id: "mock_role_09",
    name: "小星",
    avatar: "https://picsum.photos/seed/role09/200",
  },
];
