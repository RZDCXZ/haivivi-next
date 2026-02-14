/**
 * 读取由 seed/user.ts 生成的用户 ID 映射（按 label 分组）
 *
 * 使用方式:
 *   import { getUserIds } from "./user-ids";
 *
 *   const [adminId] = getUserIds("admin");
 *   const parentIds = getUserIds("parent");
 *   const vipIds = getUserIds("vip");
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const USER_IDS_PATH = path.resolve(__dirname, "user-ids.json");

type UserIdsData = Record<string, string[]>;

let _data: UserIdsData | null = null;

function load(): UserIdsData {
  if (_data) {
    return _data;
  }

  if (!fs.existsSync(USER_IDS_PATH)) {
    throw new Error(
      `用户 ID 文件不存在: ${USER_IDS_PATH}\n请先运行 pnpm db:seed-ext 生成用户数据`
    );
  }

  const raw = fs.readFileSync(USER_IDS_PATH, "utf-8");
  _data = JSON.parse(raw) as UserIdsData;
  return _data;
}

/**
 * 按 label 获取用户 ID 列表
 * @param label 标签，如 "admin", "parent", "vip", "new", "trial"
 */
export function getUserIds(label: string): string[] {
  const data = load();
  const ids = data[label];
  if (!ids || ids.length === 0) {
    throw new Error(
      `未找到 label="${label}" 对应的用户，可用 labels: ${Object.keys(data).join(", ")}`
    );
  }
  return ids;
}

/** 获取所有 label 分组 */
export function getAllLabels(): Record<string, string[]> {
  const data = load();
  return Object.fromEntries(Object.entries(data).map(([k, v]) => [k, [...v]]));
}
