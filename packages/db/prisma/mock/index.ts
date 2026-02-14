/**
 * Mock 数据统一入口
 *
 * 当 DB_SEED_MOCK=true 时由 seed.ts 调用
 * 所有 mock 数据使用固定 ID + upsert，确保幂等可重复执行
 */

import { db } from "../../index";
import { mockFigurines } from "./figurines";
import { mockLeads } from "./leads";
import { mockPresetPrompts } from "./preset-prompts";
import { mockPromotions } from "./promotions";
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

/** seed 小塑像 */
async function seedFigurines() {
  const ids = mockFigurines.map((f) => f.id);

  await db.figurine.deleteMany({ where: { id: { in: ids } } });
  await db.figurine.createMany({ data: mockFigurines });

  console.log(`  ✅ 小塑像: ${mockFigurines.length} 条`);
}

/** seed 促销 */
async function seedPromotions() {
  const ids = mockPromotions.map((p) => p.id);

  await db.promotion.deleteMany({ where: { id: { in: ids } } });
  await db.promotion.createMany({ data: mockPromotions });

  console.log(`  ✅ 促销: ${mockPromotions.length} 条`);
}

/** seed 订阅邮箱 */
async function seedLeads() {
  const ids = mockLeads.map((s) => s.id);

  await db.lead.deleteMany({ where: { id: { in: ids } } });
  await db.lead.createMany({ data: mockLeads });

  console.log(`  ✅ 订阅邮箱: ${mockLeads.length} 条`);
}

/** 执行所有 mock 数据 seeding */
export async function seedMock() {
  console.log("🎭 开始创建 Mock 数据...");

  await seedPresetPrompts();
  await seedUsers();
  await seedWishlists();
  await seedTags();
  await seedFigurines();
  await seedPromotions(); // 依赖 figurines，需在其后执行
  await seedLeads();

  console.log("🎭 Mock 数据创建完成！");
}
