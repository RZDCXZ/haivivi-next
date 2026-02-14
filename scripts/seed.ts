/**
 * Seed Auth 服务数据
 *
 * 统一编排 Auth 服务的数据预建：
 * 1. 命名空间（幂等，已存在则跳过）
 * 2. 用户（幂等，sys 按用户名匹配，pub 按手机号匹配）
 *    - fixtures 中的预设用户（结果写入 user-ids.json）
 *    - 额外生成 10,000 条随机用户
 *
 * 用法: npx tsx scripts/seed-auth.ts
 */

import "dotenv/config";

// UAT 环境使用自签名证书，跳过 TLS 校验
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// 初始化 auth client（副作用导入）
import { auth } from "../packages/services/auth/client.js";
import type { User } from "../packages/services/auth/types.js";
import {
  upsertUserByPhone,
  upsertUserByUsername,
} from "../packages/services/auth/user.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const BATCH_SIZE = 20;
const RANDOM_USER_COUNT = 10_000;

// ─── Helpers ─────────────────────────────────────────────

function showProgress(current: number, total: number, label: string) {
  const width = 30;
  const filled = Math.round((current / total) * width);
  const bar = "█".repeat(filled) + "░".repeat(width - filled);
  const pct = Math.round((current / total) * 100);
  process.stdout.write(`\r  ${label} ${bar} ${pct}% (${current}/${total})`);
  if (current >= total) {
    process.stdout.write("\n");
  }
}

async function runBatch<T, R>(
  items: T[],
  batchSize: number,
  fn: (item: T) => Promise<R>,
  onProgress?: (done: number, total: number) => void
): Promise<R[]> {
  const results: R[] = [];
  const total = items.length;
  for (let i = 0; i < total; i += batchSize) {
    const chunk = items.slice(i, i + batchSize);
    const out = await Promise.all(chunk.map(fn));
    results.push(...out);
    onProgress?.(Math.min(i + batchSize, total), total);
  }
  return results;
}

// ─── Types ───────────────────────────────────────────────

type NamespaceDef = {
  key: string;
  name: string;
  ns?: string;
  desc?: string;
};

type SysUserDef = {
  type: "sys";
  username: string;
  phone: string;
  name: string;
  ns: string;
  roles?: string[];
  labels?: string[];
};

type PubUserDef = {
  type: "pub";
  phone: string;
  name: string;
  ns: string;
  labels?: string[];
};

type UserDef = SysUserDef | PubUserDef;

// ─── Namespace ───────────────────────────────────────────

async function ensureNamespace(ns: NamespaceDef): Promise<void> {
  try {
    await auth.getNamespace({ path: { key: ns.key } });
    console.log(`  ⏭️  已存在: ${ns.key} (${ns.name})`);
  } catch {
    await auth.createNamespace({
      body: {
        key: ns.key,
        name: ns.name,
        ns: ns.ns,
        desc: ns.desc,
      },
    });
    console.log(`  ✅ 已创建: ${ns.key} (${ns.name})`);
  }
}

async function seedNamespaces(): Promise<string[]> {
  const filePath = path.resolve(__dirname, "../fixtures/namespaces.json");
  const data: NamespaceDef[] = JSON.parse(fs.readFileSync(filePath, "utf-8"));

  console.log("🏷️  Seed 命名空间...\n");
  for (const ns of data) {
    await ensureNamespace(ns);
  }
  console.log("");

  return data.map((ns) => ns.key);
}

// ─── User ────────────────────────────────────────────────

const USER_IDS_OUTPUT = path.resolve(
  __dirname,
  "../packages/db/prisma/mock/user-ids.json"
);

const SURNAMES = [
  "张",
  "李",
  "王",
  "刘",
  "陈",
  "杨",
  "赵",
  "黄",
  "周",
  "吴",
  "徐",
  "孙",
  "马",
  "朱",
  "胡",
  "郭",
  "林",
  "何",
  "高",
  "罗",
  "郑",
  "梁",
  "谢",
  "宋",
  "唐",
  "韩",
  "曹",
  "许",
  "邓",
  "萧",
];

const GIVEN_NAMES = [
  "伟",
  "芳",
  "娜",
  "敏",
  "静",
  "丽",
  "强",
  "磊",
  "军",
  "洋",
  "勇",
  "艳",
  "杰",
  "涛",
  "明",
  "超",
  "秀英",
  "华",
  "慧",
  "建华",
  "志强",
  "建国",
  "文",
  "平",
  "东",
  "雪",
  "梅",
  "鑫",
  "浩",
  "宇",
  "欣",
  "婷",
  "瑞",
  "航",
  "晨",
  "泽",
  "佳",
  "睿",
  "思",
  "怡",
];

function randomPick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateRandomUsers(
  count: number,
  namespaces: string[]
): PubUserDef[] {
  return Array.from({ length: count }, (_, i) => ({
    type: "pub" as const,
    phone: `199${String(i).padStart(8, "0")}`,
    name: `${randomPick(SURNAMES)}${randomPick(GIVEN_NAMES)}`,
    ns: namespaces[i % namespaces.length],
  }));
}

function upsertUser(user: UserDef): Promise<User> {
  if (user.type === "sys") {
    return upsertUserByUsername(user.username, {
      name: user.name,
      username: user.username,
      ns: user.ns,
      phone: user.phone,
      roles: user.roles,
    });
  }

  return upsertUserByPhone(user.phone, {
    name: user.name,
    ns: user.ns,
    phone: user.phone,
  });
}

async function seedUsers(namespaces: string[]): Promise<void> {
  const filePath = path.resolve(__dirname, "../fixtures/users.json");
  const fixtureUsers: UserDef[] = JSON.parse(
    fs.readFileSync(filePath, "utf-8")
  );

  // ── Phase 1: 预设用户 ──
  console.log("🔑 Seed 预设用户...\n");

  const results = await runBatch(
    fixtureUsers,
    BATCH_SIZE,
    (user) => upsertUser(user),
    (done, total) => showProgress(done, total, "预设用户")
  );

  // 按原始顺序收集 label → id 映射，保证输出稳定
  const byLabel: Record<string, string[]> = {};
  for (let i = 0; i < fixtureUsers.length; i++) {
    for (const label of fixtureUsers[i].labels ?? []) {
      if (!byLabel[label]) {
        byLabel[label] = [];
      }
      byLabel[label].push(results[i].id);
    }
  }

  // 写入 user-ids.json
  fs.mkdirSync(path.dirname(USER_IDS_OUTPUT), { recursive: true });
  fs.writeFileSync(USER_IDS_OUTPUT, `${JSON.stringify(byLabel, null, 2)}\n`);
  console.log(
    `  📄 用户 ID 已写入: ${path.relative(process.cwd(), USER_IDS_OUTPUT)}\n`
  );

  // ── Phase 2: 随机用户 ──
  console.log("🎲 Seed 随机用户...\n");

  const randomUsers = generateRandomUsers(RANDOM_USER_COUNT, namespaces);

  await runBatch(
    randomUsers,
    BATCH_SIZE,
    (user) =>
      upsertUserByPhone(user.phone, {
        name: user.name,
        ns: user.ns,
        phone: user.phone,
      }),
    (done, total) => showProgress(done, total, "随机用户")
  );
}

// ─── Main ────────────────────────────────────────────────

async function main() {
  console.log("🚀 开始 Seed Auth 服务数据...\n");

  const namespaces = await seedNamespaces();
  await seedUsers(namespaces);

  console.log("\n🎉 Auth 服务数据 Seed 完成！");
}

main().catch((e) => {
  console.error("❌ Seed 失败:", e);
  process.exit(1);
});
