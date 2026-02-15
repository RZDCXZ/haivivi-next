/**
 * Seed Auth 服务数据
 *
 * 统一编排 Auth 服务的数据预建：
 * 1. 命名空间（幂等，已存在则跳过）
 * 2. 用户（幂等，sys 按用户名匹配，pub 按手机号匹配）
 *    - fixtures 中的预设用户（结果写入 user-ids.json）
 *
 * 用法: npx tsx scripts/seed.ts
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

async function seedUsers(): Promise<void> {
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
}

// ─── Main ────────────────────────────────────────────────

async function main() {
  console.log("🚀 开始 Seed Auth 服务数据...\n");

  await seedNamespaces();
  await seedUsers();

  console.log("\n🎉 Auth 服务数据 Seed 完成！");
}

main().catch((e) => {
  console.error("❌ Seed 失败:", e);
  process.exit(1);
});
