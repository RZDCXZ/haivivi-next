/**
 * Admin 站点地图
 *
 * 集中管理所有路由路径，支持 path 参数和 search 参数
 * Search 参数类型从各页面的 schema.ts 推导，保持单一真相来源
 */

import type { SearchInput as DevicesSearch } from "./app/(authenticated)/devices/list/devices/schema";
import type { SearchInput as AudioTracksSearch } from "./app/(authenticated)/digital-content/audio-tracks/schema";
import type { SearchInput as CharactersSearch } from "./app/(authenticated)/digital-content/characters/schema";
import type { SearchInput as ChatTopicsSearch } from "./app/(authenticated)/digital-content/chat-topics/schema";
import type { SearchInput as PodcastsSearch } from "./app/(authenticated)/digital-content/podcasts/schema";
import type { SearchInput as PresetPromptsSearch } from "./app/(authenticated)/digital-content/preset-prompts/schema";
import type { SearchInput as TagsSearch } from "./app/(authenticated)/digital-content/tags/schema";
import type { SearchInput as LeadsSearch } from "./app/(authenticated)/feedback/leads/schema";
import type { SearchInput as WishlistSearch } from "./app/(authenticated)/feedback/wishlist/schema";
import type { SearchInput as CampaignsSearch } from "./app/(authenticated)/redemption/campaigns/schema";

type PageSearch = {
  page?: number;
  size?: number;
};

function toSearch(params?: Record<string, unknown>): string {
  if (!params) {
    return "";
  }
  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) {
      continue;
    }
    if (Array.isArray(value)) {
      for (const v of value) {
        searchParams.append(key, String(v));
      }
    } else {
      searchParams.set(key, String(value));
    }
  }
  const str = searchParams.toString();
  return str ? `?${str}` : "";
}

// ============================================
// 站点地图
// ============================================

export const sitemap = {
  home: () => "/",
  memory: (id: string) => `/memory/${id}`,
  memoryBubbleHouse: (id: string) => `/memory/${id}/bubble-house`,
  memoryInfo: (id: string) => `/memory/${id}/info`,
  user: (id: string) => `/user/${id}`,
  userDevices: (id: string) => `/user/${id}/devices`,
  userFigurines: (id: string) => `/user/${id}/figurines`,
  userMemories: (id: string) => `/user/${id}/memories`,
  userPoints: (id: string) => `/user/${id}/points`,
  userSubscriptions: (id: string) => `/user/${id}/subscriptions`,
  users: (search?: PageSearch) => `/users${toSearch(search)}`,

  analytics: {
    characterActivity: () => "/analytics/character-activity",
    deviceActivity: () => "/analytics/device-activity",
    logAnalysis: () => "/analytics/log-analysis",
    marketing: () => "/analytics/marketing",
  },

  devices: {
    device: (id: string) => `/device/${id}`,
    list: (search?: PageSearch) => `/devices/list${toSearch(search)}`,
    listDevices: (search?: DevicesSearch) => `/devices/list/devices${toSearch(search)}`,
    series: (search?: PageSearch) => `/products/series${toSearch(search)}`,
  },

  digitalContent: {
    album: (id: string) => `/album/${id}`,
    albums: (search?: PageSearch) => `/digital-content/albums${toSearch(search)}`,
    audioTracks: (search?: AudioTracksSearch) => `/digital-content/audio-tracks${toSearch(search)}`,
    character: (id: string) => `/character/${id}`,
    characterFigurines: (id: string) => `/character/${id}/figurines`,
    characterInfo: (id: string) => `/character/${id}/info`,
    characterTriggers: (id: string) => `/character/${id}/triggers`,
    characters: (search?: CharactersSearch) => `/digital-content/characters${toSearch(search)}`,
    chatTopic: (id: string) => `/chat-topic/${id}`,
    chatTopicInfo: (id: string) => `/chat-topic/${id}/info`,
    chatTopicTriggers: (id: string) => `/chat-topic/${id}/triggers`,
    chatTopics: (search?: ChatTopicsSearch) => `/digital-content/chat-topics${toSearch(search)}`,
    figurine: (id: string) => `/figurine/${id}`,
    figurineEdit: (id: string) => `/figurine/${id}/edit`,
    figurines: (search?: PageSearch) => `/digital-content/figurines${toSearch(search)}`,
    podcast: (id: string) => `/podcast/${id}`,
    podcasts: (search?: PodcastsSearch) => `/digital-content/podcasts${toSearch(search)}`,
    presetPrompts: (search?: PresetPromptsSearch) => `/digital-content/preset-prompts${toSearch(search)}`,
    tags: (search?: TagsSearch) => `/digital-content/tags${toSearch(search)}`,
    voice: (id: string) => `/voice/${id}`,
    voices: (search?: PageSearch) => `/digital-content/voices${toSearch(search)}`,
  },

  feedback: {
    leads: (search?: LeadsSearch) => `/feedback/leads${toSearch(search)}`,
    reports: (search?: PageSearch) => `/feedback/reports${toSearch(search)}`,
    wishlist: (search?: WishlistSearch) => `/feedback/wishlist${toSearch(search)}`,
  },

  redemption: {
    campaign: (id: string) => `/campaign/${id}`,
    campaigns: (search?: CampaignsSearch) => `/redemption/campaigns${toSearch(search)}`,
    deviceGiftCards: (search?: PageSearch) => `/redemption/device-gift-cards${toSearch(search)}`,
    figurineCards: (search?: PageSearch) => `/redemption/figurine-cards${toSearch(search)}`,
    generalGiftCards: (search?: PageSearch) => `/redemption/general-gift-cards${toSearch(search)}`,
  },

  settings: {
    sysAccounts: (search?: PageSearch) => `/settings/sys-accounts${toSearch(search)}`,
    notification: (id: string) => `/notification/${id}`,
    notifications: (search?: PageSearch) => `/settings/notifications${toSearch(search)}`,
    website: () => "/settings/website",
  },
};
