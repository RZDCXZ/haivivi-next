import type { NavRoute } from "@repo/ui";
import {
  BotIcon,
  ChartLineIcon,
  DockIcon,
  MessagesSquareIcon,
  SettingsIcon,
  SparklesIcon,
  UsersIcon,
} from "lucide-react";

import { sitemap } from "@/sitemap";
import type { RouteItem } from "@/types/route";

export const routes: RouteItem[] = [
  {
    title: "用户",
    icon: <UsersIcon />,
    href: sitemap.users(),
  },
  {
    title: "数字内容",
    icon: <SparklesIcon />,
    children: [
      { title: "角色", href: sitemap.digitalContent.characters() },
      { title: "声音", href: sitemap.digitalContent.voices() },
      { title: "聊天主题", href: sitemap.digitalContent.chatTopics() },
      { title: "播客", href: sitemap.digitalContent.podcasts() },
      { title: "专辑", href: sitemap.digitalContent.albums() },
      { title: "曲库", href: sitemap.digitalContent.audioTracks() },
      { title: "预设提示词", href: sitemap.digitalContent.presetPrompts() },
      { title: "标签", href: sitemap.digitalContent.tags() },
      { title: "小塑像", href: sitemap.digitalContent.figurines() },
    ],
  },
  {
    title: "兑换卡",
    icon: <DockIcon />,
    children: [
      { title: "促销", href: sitemap.redemption.campaigns() },
      { title: "设备礼品卡", href: sitemap.redemption.deviceGiftCards() },
      { title: "通用礼品卡", href: sitemap.redemption.generalGiftCards() },
      { title: "小塑像兑换卡", href: sitemap.redemption.figurineCards() },
    ],
  },
  {
    title: "设备管理",
    icon: <BotIcon />,
    children: [
      { title: "产品系列", href: sitemap.devices.series() },
      { title: "设备", href: sitemap.devices.list() },
    ],
  },
  {
    title: "统计分析",
    icon: <ChartLineIcon />,
    children: [
      { title: "角色活跃度", href: sitemap.analytics.characterActivity() },
      { title: "设备活跃度", href: sitemap.analytics.deviceActivity() },
      { title: "日志内容分析", href: sitemap.analytics.logAnalysis() },
      { title: "营销分析", href: sitemap.analytics.marketing() },
    ],
  },
  {
    title: "用户反馈",
    icon: <MessagesSquareIcon />,
    children: [
      { title: "心愿单", href: sitemap.feedback.wishlist() },
      { title: "不良信息反馈", href: sitemap.feedback.reports() },
      { title: "订阅邮箱", href: sitemap.feedback.leads() },
    ],
  },
  {
    title: "系统设置",
    icon: <SettingsIcon />,
    children: [
      { title: "站内信", href: sitemap.settings.notifications() },
      { title: "官网配置", href: sitemap.settings.website() },
      { title: "账户管理", href: sitemap.settings.accounts() },
    ],
  },
];

function matchesHref(pathname: string, href?: string): boolean {
  return !!href && (pathname === href || pathname.startsWith(`${href}/`));
}

/**
 * 根据路径查找面包屑（纯展示，与侧边栏菜单结构一致）
 * 最多两级：主菜单 > 子菜单
 */
export function findBreadcrumb(pathname: string): {
  parent?: string;
  current: string;
} {
  for (const route of routes) {
    if (matchesHref(pathname, route.href)) {
      return { current: route.title };
    }
    if (route.children) {
      for (const child of route.children) {
        if (matchesHref(pathname, child.href)) {
          return { parent: route.title, current: child.title };
        }
      }
    }
  }

  return { current: "首页" };
}

// ============================================
// 详情页导航配置
// ============================================

/**
 * 详情页导航配置
 * key: 详情页类型（对应路由前缀，如 "user" 对应 "/user/:id"）
 * value: 返回导航项数组的函数，接收 id 参数
 */
export type DetailNavConfig = {
  /** 详情页标题 */
  title: string;
  /** 返回列表页的路径 */
  backPath: string;
  /** 导航 tabs 配置 */
  navs: (id: string) => NavRoute[];
};

export const detailNavs: Record<string, DetailNavConfig> = {
  user: {
    title: "用户详情",
    backPath: sitemap.users(),
    navs: (id) => [
      { title: "记忆体列表", href: `${sitemap.user(id)}/memories` },
      { title: "设备列表", href: `${sitemap.user(id)}/devices` },
      { title: "开通记录", href: `${sitemap.user(id)}/subscriptions` },
      { title: "潮玩", href: `${sitemap.user(id)}/figurines` },
      { title: "积分明细", href: `${sitemap.user(id)}/points` },
    ],
  },
  character: {
    title: "角色详情",
    backPath: sitemap.digitalContent.characters(),
    navs: (id) => [
      {
        title: "基本信息",
        href: `${sitemap.digitalContent.character(id)}/info`,
      },
      {
        title: "触发器",
        href: `${sitemap.digitalContent.character(id)}/triggers`,
      },
      {
        title: "小塑像",
        href: `${sitemap.digitalContent.character(id)}/figurines`,
      },
    ],
  },
  "chat-topic": {
    title: "聊天主题详情",
    backPath: sitemap.digitalContent.chatTopics(),
    navs: (id) => [
      {
        title: "基本信息",
        href: `${sitemap.digitalContent.chatTopic(id)}/info`,
      },
      {
        title: "触发器",
        href: `${sitemap.digitalContent.chatTopic(id)}/triggers`,
      },
    ],
  },
  memory: {
    title: "记忆体详情",
    backPath: sitemap.users(),
    navs: (id) => [
      { title: "基本信息", href: `/memory/${id}/info` },
      { title: "泡泡屋", href: `/memory/${id}/bubble-house` },
    ],
  },
};
