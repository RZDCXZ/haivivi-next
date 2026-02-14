/**
 * Mock 数据统一入口
 *
 * 当 DB_SEED_MOCK=true 时由 seed.ts 调用
 * 所有 mock 数据使用固定 ID + upsert，确保幂等可重复执行
 */

import { db } from "../../index";
import { mockPresetPrompts } from "./preset-prompts";
import { mockTags } from "./tags";
import { mockUsers } from "./users";
import { mockWishlists } from "./wishlist";

/** seed 用户数据 */
async function seedUsers() {
  const ids = mockUsers.map((u) => u.id);
  // 先清理掉引用这些用户的心愿单，避免外键约束导致无法删除用户
  const wishlistIds = mockWishlists.map((w) => w.id);

  await db.wishlist.deleteMany({ where: { id: { in: wishlistIds } } });
  await db.user.deleteMany({ where: { id: { in: ids } } });
  await db.user.createMany({ data: mockUsers });

  console.log(`  ✅ 用户: ${mockUsers.length} 条`);
}

/** seed 预设提示词 */
async function seedPresetPrompts() {
  const ids = mockPresetPrompts.map((p) => p.id);

  await db.presetPrompt.deleteMany({ where: { id: { in: ids } } });
  await db.presetPrompt.createMany({ data: mockPresetPrompts });

  console.log(`  ✅ 预设提示词: ${mockPresetPrompts.length} 条`);
}

/** seed 心愿单 */
async function seedWishlists() {
  const ids = mockWishlists.map((w) => w.id);

  await db.wishlist.deleteMany({ where: { id: { in: ids } } });
  await db.wishlist.createMany({ data: mockWishlists });

  console.log(`  ✅ 心愿单: ${mockWishlists.length} 条`);
}
/** seed 标签 */
async function seedTags() {
  const ids = mockTags.map((t) => t.id);

  // 先删除已有的 mock 数据，再批量创建，确保幂等
  await db.tag.deleteMany({ where: { id: { in: ids } } });
  await db.tag.createMany({ data: mockTags });

  console.log(`  ✅ 标签: ${mockTags.length} 条`);
}

/** 执行所有 mock 数据 seeding */
export async function seedMock() {
  console.log("🎭 开始创建 Mock 数据...");

  await seedPresetPrompts();
  await seedUsers();
  await seedWishlists();
  await seedTags();
  // 后续新增模块在此追加，例如：
  // await seedUsers();
  // await seedProducts();

  console.log("🎭 Mock 数据创建完成！");
}
