import { Roles } from "./role";

/** 角色选项（用于筛选器和 Select） */
export const ROLE_OPTIONS = Roles.map((r) => ({
  key: r.value,
  label: r.label,
  value: r.value,
}));

/** 启用状态选项 */
export const ACTIVE_OPTIONS = [
  { key: "true", label: "已启用", value: true },
  { key: "false", label: "未启用", value: false },
];
