/**
 * Mock 数据统一入口
 *
 * 当 DB_SEED_MOCK=true 时由 seed.ts 调用
 * 所有 mock 数据使用固定 ID + upsert，确保幂等可重复执行
 */

import { db } from "../../index";
import { mockAlbums } from "./albums";
import { mockAudioTracks } from "./audio-tracks";
import { mockCampaigns } from "./campaigns";
import { mockCharacterTriggers } from "./character-triggers";
import { mockCharacters } from "./characters";
import { mockChatTopics } from "./chat-topics";
import { mockDeviceGiftCards } from "./device-gift-cards";
import { mockDevices } from "./devices";
import { mockFeedbacks } from "./feedback";
import { mockFigurines } from "./figurines";
import { mockLeads } from "./leads";
import { mockNotifications } from "./notifications";
import { mockPodcasts } from "./podcasts";
import { mockPresetPrompts } from "./preset-prompts";
import {
  mockProductSeries,
  productSeriesCharacterAssociations,
} from "./product-series";
import { mockTags } from "./tags";
import { mockTtsModels } from "./tts-models";
import { mockUsers } from "./users";
import { mockVirtualDevices } from "./virtual-devices";
import { mockVoices } from "./voices";
import { mockWishlists } from "./wishlist";

/** seed 用户数据 */
async function seedUsers() {
  const ids = mockUsers.map((u) => u.id);
  const wishlistIds = mockWishlists.map((w) => w.id);
  const feedbackIds = mockFeedbacks.map((f) => f.id);

  // 先删关联 user 的设备礼品卡，避免删除用户时触发 FK 约束
  await db.deviceGiftCard.deleteMany({ where: { userId: { in: ids } } });
  await db.feedback.deleteMany({ where: { id: { in: feedbackIds } } });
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

/** seed 曲库（AudioTrack） */
async function seedAudioTracks() {
  const ids = mockAudioTracks.map((s) => s.id);

  await db.audioTrack.deleteMany({ where: { id: { in: ids } } });
  await db.audioTrack.createMany({ data: mockAudioTracks });

  console.log(`  ✅ 曲库: ${mockAudioTracks.length} 条`);
}

/** seed 标签 */
async function seedTags() {
  const ids = mockTags.map((t) => t.id);

  // 先删除已有的 mock 数据，再批量创建，确保幂等
  await db.tag.deleteMany({ where: { id: { in: ids } } });
  await db.tag.createMany({ data: mockTags });

  console.log(`  ✅ 标签: ${mockTags.length} 条`);
}

/** seed TTS 模型 */
async function seedTtsModels() {
  const ids = mockTtsModels.map((t) => t.id);

  await db.voice.deleteMany({ where: { ttsModelId: { in: ids } } });
  await db.ttsModel.deleteMany({ where: { id: { in: ids } } });
  await db.ttsModel.createMany({ data: mockTtsModels });

  console.log(`  ✅ TTS 模型: ${mockTtsModels.length} 条`);
}

/** seed 声音 */
/** seed 声音（Voice） */
async function seedVoices() {
  const ids = mockVoices.map((v) => v.id);

  await db.voice.deleteMany({ where: { id: { in: ids } } });
  await db.voice.createMany({ data: mockVoices });

  console.log(`  ✅ 声音: ${mockVoices.length} 条`);
}

/** seed 播客（Podcast） */
async function seedPodcasts() {
  const ids = mockPodcasts.map((p) => p.id);
  const characterIds = mockCharacters.map((c) => c.id);

  await db.podcast.deleteMany({ where: { id: { in: ids } } });
  await db.podcast.createMany({ data: mockPodcasts });

  // 多对多关联需要逐条 update + connect，createMany 不支持嵌套写入
  for (let index = 0; index < mockPodcasts.length; index++) {
    const podcast = mockPodcasts[index];
    const base = index % characterIds.length;
    const relatedCharacterIds = [
      characterIds[base],
      characterIds[(base + 7) % characterIds.length],
      characterIds[(base + 13) % characterIds.length],
    ];

    await db.podcast.update({
      where: { id: podcast.id },
      data: {
        characters: {
          connect: relatedCharacterIds.map((id) => ({ id })),
        },
      },
    });
  }

  console.log(`  ✅ 播客: ${mockPodcasts.length} 条`);
}

/** seed 记忆体（VirtualDevice） */
async function seedVirtualDevices() {
  const ids = mockVirtualDevices.map((v) => v.id);

  await db.virtualDevice.deleteMany({ where: { id: { in: ids } } });
  await db.virtualDevice.createMany({ data: mockVirtualDevices });

  console.log(`  ✅ 记忆体: ${mockVirtualDevices.length} 条`);
}

/** seed 设备（Device） */
async function seedDevices() {
  const ids = mockDevices.map((d) => d.id);

  // 先删关联 device 的设备礼品卡，避免删除设备时触发 FK 约束
  await db.deviceGiftCard.deleteMany({ where: { deviceId: { in: ids } } });
  await db.device.deleteMany({ where: { id: { in: ids } } });
  await db.device.createMany({ data: mockDevices });

  console.log(`  ✅ 设备: ${mockDevices.length} 条`);
}

/** seed 角色（小塑像所属） */
async function seedCharacters() {
  const ids = mockCharacters.map((c) => c.id);

  // 先删引用该角色的 figurine，再删角色，避免 FK 约束
  await db.figurine.deleteMany({ where: { characterId: { in: ids } } });
  await db.characterTrigger.deleteMany({ where: { characterId: { in: ids } } });
  await db.character.deleteMany({ where: { id: { in: ids } } });
  await db.character.createMany({ data: mockCharacters });

  console.log(`  ✅ 角色（Character）: ${mockCharacters.length} 条`);
}

/** seed 角色-标签关联（用于测试关联删除） */
async function seedCharacterTags() {
  const associations: { characterId: string; tagIds: string[] }[] = [
    {
      characterId: "mock_character_01",
      tagIds: ["mock_tag_01", "mock_tag_08", "mock_tag_16"],
    },
    {
      characterId: "mock_character_02",
      tagIds: ["mock_tag_09", "mock_tag_12"],
    },
    {
      characterId: "mock_character_03",
      tagIds: ["mock_tag_08", "mock_tag_11", "mock_tag_17"],
    },
    {
      characterId: "mock_character_04",
      tagIds: ["mock_tag_02", "mock_tag_03"],
    },
    {
      characterId: "mock_character_05",
      tagIds: ["mock_tag_06", "mock_tag_10", "mock_tag_20"],
    },
  ];

  let count = 0;
  for (const { characterId, tagIds } of associations) {
    await db.character.update({
      where: { id: characterId },
      data: { tags: { connect: tagIds.map((id) => ({ id })) } },
    });
    count += tagIds.length;
  }

  console.log(`  ✅ 角色-标签关联: ${count} 条`);
}

/** seed 角色-播客关联 */
async function seedCharacterPodcasts() {
  const associations: { characterId: string; podcastIds: string[] }[] = [
    {
      characterId: "mock_character_01",
      podcastIds: ["mock_podcast_01", "mock_podcast_11"],
    },
    {
      characterId: "mock_character_02",
      podcastIds: ["mock_podcast_02"],
    },
    {
      characterId: "mock_character_03",
      podcastIds: ["mock_podcast_03", "mock_podcast_21"],
    },
    {
      characterId: "mock_character_04",
      podcastIds: ["mock_podcast_09", "mock_podcast_19"],
    },
  ];

  let count = 0;
  for (const { characterId, podcastIds } of associations) {
    await db.character.update({
      where: { id: characterId },
      data: { podcasts: { connect: podcastIds.map((id) => ({ id })) } },
    });
    count += podcastIds.length;
  }

  console.log(`  ✅ 角色-播客关联: ${count} 条`);
}

/** seed 小塑像 */
async function seedFigurines() {
  const ids = mockFigurines.map((f) => f.id);

  await db.figurine.deleteMany({ where: { id: { in: ids } } });
  await db.figurine.createMany({ data: mockFigurines });

  console.log(`  ✅ 小塑像: ${mockFigurines.length} 条`);
}

/** seed 促销（Campaign） */
async function seedCampaigns() {
  const ids = mockCampaigns.map((p) => p.id);

  // 先删关联 campaign 的设备礼品卡，避免删除促销时触发 FK 约束
  await db.deviceGiftCard.deleteMany({ where: { campaignId: { in: ids } } });
  await db.campaign.deleteMany({ where: { id: { in: ids } } });
  await db.campaign.createMany({ data: mockCampaigns });

  console.log(`  ✅ 促销: ${mockCampaigns.length} 条`);
}

/** seed 设备礼品卡（DeviceGiftCard） */
async function seedDeviceGiftCards() {
  const ids = mockDeviceGiftCards.map((card) => card.id);

  await db.deviceGiftCard.deleteMany({ where: { id: { in: ids } } });
  await db.deviceGiftCard.createMany({ data: mockDeviceGiftCards });

  console.log(`  ✅ 设备礼品卡: ${mockDeviceGiftCards.length} 条`);
}

/** seed 订阅邮箱 */
async function seedLeads() {
  const ids = mockLeads.map((s) => s.id);

  await db.lead.deleteMany({ where: { id: { in: ids } } });
  await db.lead.createMany({ data: mockLeads });

  console.log(`  ✅ 订阅邮箱: ${mockLeads.length} 条`);
}

/** seed 专辑（含多对多关联 Character） */
async function seedAlbums() {
  const ids = mockAlbums.map((a) => a.id);

  // 先删除已有的 mock 数据
  await db.album.deleteMany({ where: { id: { in: ids } } });

  // 多对多关联需要逐条 create + connect，createMany 不支持嵌套写入；字段与 schema 一致
  for (const { characterIds, ...rest } of mockAlbums) {
    await db.album.create({
      data: {
        ...rest,
        cover: rest.cover ?? "",
        characters:
          characterIds.length > 0
            ? { connect: characterIds.map((id) => ({ id })) }
            : undefined,
      },
    });
  }

  console.log(`  ✅ 专辑: ${mockAlbums.length} 条`);
}

/** seed 聊天主题（含多对多关联 Character） */
async function seedChatTopics() {
  const ids = mockChatTopics.map((t) => t.id);

  // 先删除已有的 mock 数据
  await db.chatTopic.deleteMany({ where: { id: { in: ids } } });

  // 多对多关联需要逐条 create + connect，createMany 不支持嵌套写入；字段与 schema 一致
  for (const { characterIds, ...rest } of mockChatTopics) {
    await db.chatTopic.create({
      data: {
        ...rest,
        avatar: rest.avatar ?? "",
        prompt: rest.prompt ?? "",
        characters:
          characterIds.length > 0
            ? { connect: characterIds.map((id) => ({ id })) }
            : undefined,
      },
    });
  }

  console.log(`  ✅ 聊天主题: ${mockChatTopics.length} 条`);
}

/** seed 通知 */
async function seedNotifications() {
  const ids = mockNotifications.map((n) => n.id);

  await db.notification.deleteMany({ where: { id: { in: ids } } });
  await db.notification.createMany({ data: mockNotifications });

  console.log(`  ✅ 通知: ${mockNotifications.length} 条`);
}

/** seed 不良信息反馈 */
async function seedFeedbacks() {
  const ids = mockFeedbacks.map((f) => f.id);

  await db.feedback.deleteMany({ where: { id: { in: ids } } });
  await db.feedback.createMany({ data: mockFeedbacks });

  console.log(`  ✅ 不良信息反馈: ${mockFeedbacks.length} 条`);
}

/** seed 产品系列（含多对多关联 Character） */
async function seedProductSeries() {
  const ids = mockProductSeries.map((p) => p.id);

  await db.productSeries.deleteMany({ where: { id: { in: ids } } });

  for (const {
    productSeriesId,
    characterIds,
  } of productSeriesCharacterAssociations) {
    const series = mockProductSeries.find((p) => p.id === productSeriesId);
    if (!series) {
      continue;
    }
    await db.productSeries.create({
      data: {
        id: series.id,
        name: series.name,
        characters:
          characterIds.length > 0
            ? { connect: characterIds.map((id) => ({ id })) }
            : undefined,
      },
    });
  }

  console.log(`  ✅ 产品系列: ${mockProductSeries.length} 条`);
}

/** seed 角色触发器 */
async function seedCharacterTriggers() {
  const ids = mockCharacterTriggers.map((t) => t.id);

  await db.characterTrigger.deleteMany({ where: { id: { in: ids } } });
  await db.characterTrigger.createMany({ data: mockCharacterTriggers });

  console.log(`  ✅ 角色触发器: ${mockCharacterTriggers.length} 条`);
}

/** 执行所有 mock 数据 seeding */
export async function seedMock() {
  console.log("🎭 开始创建 Mock 数据...");

  await seedPresetPrompts();
  await seedUsers();
  await seedWishlists();
  await seedCharacters(); // 角色依赖较多，优先创建
  await seedAudioTracks();
  await seedTags();
  await seedCharacters(); // 角色在声音和小塑像之前
  await seedTtsModels();
  await seedVoices();
  await seedPodcasts();
  await seedVirtualDevices();
  await seedDevices(); // 依赖 virtualDevices，需在其后执行
  await seedCharacterTags(); // 依赖 characters + tags
  await seedCharacterPodcasts(); // 依赖 characters + podcasts
  await seedFigurines();
  await seedCampaigns(); // 依赖 figurines，需在其后执行
  await seedDeviceGiftCards(); // 依赖 campaigns/users/devices，需在其后执行
  await seedLeads();
  await seedAlbums(); // 依赖 characters（Character），需在 seedCharacters 之后
  await seedChatTopics(); // 依赖 characters（Character），需在 seedCharacters 之后
  await seedNotifications();
  await seedFeedbacks();
  await seedProductSeries(); // 依赖 characters（Character），需在 seedCharacters 之后
  await seedCharacterTriggers(); // 依赖 characters（Character），需在 seedCharacters 之后

  console.log("🎭 Mock 数据创建完成！");
}
