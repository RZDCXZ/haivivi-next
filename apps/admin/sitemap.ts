/**
 * Admin 站点地图
 *
 * 集中管理所有路由路径，支持 path 参数和 search 参数
 * Search 参数类型从各页面的 schema.ts 推导，保持单一真相来源
 */

import type { SearchInput as AudioTracksSearch } from "./app/(authenticated)/digital-content/audio-tracks/schema";
import type { SearchInput as ChatTopicsSearch } from "./app/(authenticated)/digital-content/chat-topics/schema";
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

  users: (search?: PageSearch) => `/users${toSearch(search)}`,
  user: (id: string) => `/user/${id}`,

  digitalContent: {
    characters: (search?: PageSearch) =>
      `/digital-content/characters${toSearch(search)}`,
    character: (id: string) => `/character/${id}`,

    voices: (search?: PageSearch) =>
      `/digital-content/voices${toSearch(search)}`,

    chatTopics: (search?: ChatTopicsSearch) =>
      `/digital-content/chat-topics${toSearch(search)}`,
    chatTopic: (id: string) => `/chat-topic/${id}`,

    podcasts: (search?: PageSearch) =>
      `/digital-content/podcasts${toSearch(search)}`,
    podcast: (id: string) => `/podcast/${id}`,

    albums: (search?: PageSearch) =>
      `/digital-content/albums${toSearch(search)}`,
    album: (id: string) => `/album/${id}`,

    audioTracks: (search?: AudioTracksSearch) =>
      `/digital-content/audio-tracks${toSearch(search)}`,

    presetPrompts: (search?: PresetPromptsSearch) =>
      `/digital-content/preset-prompts${toSearch(search)}`,

    tags: (search?: TagsSearch) => `/digital-content/tags${toSearch(search)}`,

    figurines: (search?: PageSearch) =>
      `/digital-content/figurines${toSearch(search)}`,
    figurine: (id: string) => `/figurine/${id}`,
  },

  redemption: {
    campaigns: (search?: CampaignsSearch) =>
      `/redemption/campaigns${toSearch(search)}`,
    campaign: (id: string) => `/campaign/${id}`,

    deviceGiftCards: (search?: PageSearch) =>
      `/redemption/device-gift-cards${toSearch(search)}`,

    generalGiftCards: (search?: PageSearch) =>
      `/redemption/general-gift-cards${toSearch(search)}`,

    figurineCards: (search?: PageSearch) =>
      `/redemption/figurine-cards${toSearch(search)}`,
  },

  devices: {
    series: (search?: PageSearch) => `/products/series${toSearch(search)}`,
    list: (search?: PageSearch) => `/devices/list${toSearch(search)}`,
    device: (id: string) => `/device/${id}`,
  },

  analytics: {
    characterActivity: () => "/analytics/character-activity",
    deviceActivity: () => "/analytics/device-activity",
    logAnalysis: () => "/analytics/log-analysis",
    marketing: () => "/analytics/marketing",
  },

  feedback: {
    wishlist: (search?: WishlistSearch) =>
      `/feedback/wishlist${toSearch(search)}`,
    reports: (search?: PageSearch) => `/feedback/reports${toSearch(search)}`,
    leads: (search?: LeadsSearch) => `/feedback/leads${toSearch(search)}`,
  },

  settings: {
    notifications: (search?: PageSearch) =>
      `/settings/notifications${toSearch(search)}`,
    notification: (id: string) => `/notification/${id}`,

    website: () => "/settings/website",
    accounts: (search?: PageSearch) => `/settings/accounts${toSearch(search)}`,
  },
};
