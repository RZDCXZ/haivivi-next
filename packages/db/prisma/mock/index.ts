/**
 * Mock 数据统一入口
 *
 * 当 DB_SEED_MOCK=true 时由 seed.ts 调用
 * 所有 mock 数据使用固定 ID + upsert，确保幂等可重复执行
 */

import { db } from "../../index";
import { mockPresetPrompts } from "./preset-prompts";

/** seed 预设提示词 */
async function seedPresetPrompts() {
  const ids = mockPresetPrompts.map((p) => p.id);

  // 先删除已有的 mock 数据，再批量创建，两步操作保证幂等
  await db.presetPrompt.deleteMany({ where: { id: { in: ids } } });
  await db.presetPrompt.createMany({ data: mockPresetPrompts });

  console.log(`  ✅ 预设提示词: ${mockPresetPrompts.length} 条`);
}

/** 执行所有 mock 数据 seeding */
export async function seedMock() {
  console.log("🎭 开始创建 Mock 数据...");

  await seedPresetPrompts();
  // 后续新增模块在此追加，例如：
  // await seedUsers();
  // await seedProducts();

  console.log("🎭 Mock 数据创建完成！");
}
