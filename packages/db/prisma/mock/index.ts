/**
 * Mock 数据统一入口
 *
 * 当 DB_SEED_MOCK=true 时由 seed.ts 调用
 * 所有 mock 数据使用固定 ID + upsert，确保幂等可重复执行
 */

import { db } from "../../index";
import { mockAlbums } from "./albums";
import { mockChatTopics } from "./chat-topics";
import { mockFigurines } from "./figurines";
import { mockLeads } from "./leads";
import { mockPresetPrompts } from "./preset-prompts";
import { mockPromotions } from "./promotions";
import { mockRoles } from "./roles";
import { mockSongs } from "./songs";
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

/** seed 曲库 */
async function seedSongs() {
  const ids = mockSongs.map((s) => s.id);

  await db.song.deleteMany({ where: { id: { in: ids } } });
  await db.song.createMany({ data: mockSongs });

  console.log(`  ✅ 曲库: ${mockSongs.length} 条`);
}

/** seed 专辑 */
async function seedAlbums() {
  const ids = mockAlbums.map((a) => a.id);

  await db.album.deleteMany({ where: { id: { in: ids } } });
  await db.album.createMany({ data: mockAlbums });

  console.log(`  ✅ 专辑: ${mockAlbums.length} 条`);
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

/** seed 角色 */
async function seedRoles() {
  const ids = mockRoles.map((r) => r.id);

  await db.role.deleteMany({ where: { id: { in: ids } } });
  await db.role.createMany({ data: mockRoles });

  console.log(`  ✅ 角色: ${mockRoles.length} 条`);
}

/** seed 聊天主题（含多对多关联） */
async function seedChatTopics() {
  const ids = mockChatTopics.map((t) => t.id);

  // 先删除已有的 mock 数据
  await db.chatTopic.deleteMany({ where: { id: { in: ids } } });

  // 多对多关联需要逐条 create + connect，createMany 不支持嵌套写入
  for (const { roleIds, ...data } of mockChatTopics) {
    await db.chatTopic.create({
      data: {
        ...data,
        roles:
          roleIds.length > 0
            ? { connect: roleIds.map((id) => ({ id })) }
            : undefined,
      },
    });
  }

  console.log(`  ✅ 聊天主题: ${mockChatTopics.length} 条`);
}

/** 执行所有 mock 数据 seeding */
export async function seedMock() {
  console.log("🎭 开始创建 Mock 数据...");

  await seedPresetPrompts();
  await seedUsers();
  await seedWishlists();
  await seedSongs();
  await seedAlbums();
  await seedTags();
  await seedFigurines();
  await seedPromotions(); // 依赖 figurines，需在其后执行
  await seedLeads();
  await seedRoles(); // 角色需在聊天主题之前创建
  await seedChatTopics(); // 依赖 roles，需在其后执行

  console.log("🎭 Mock 数据创建完成！");
}
