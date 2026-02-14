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

import type { RouteItem } from "@/types/route";

export const routes: RouteItem[] = [
  {
    title: "用户",
    icon: <UsersIcon />,
    href: "/users",
    detailPrefixes: ["/user/", "/memory/"],
  },
  {
    title: "数字内容",
    icon: <SparklesIcon />,
    children: [
      {
        title: "角色",
        href: "/digital-content/characters",
        detailPrefixes: ["/character/"],
      },
      { title: "声音", href: "/digital-content/voices" },
      {
        title: "聊天主题",
        href: "/digital-content/chat-themes",
        detailPrefixes: ["/chat-theme/"],
      },
      {
        title: "播客",
        href: "/digital-content/podcasts",
        detailPrefixes: ["/podcast/"],
      },
      {
        title: "专辑",
        href: "/digital-content/albums",
        detailPrefixes: ["/album/"],
      },
      { title: "曲库", href: "/digital-content/songs" },
      { title: "预设提示词", href: "/digital-content/preset-prompts" },
      { title: "标签", href: "/digital-content/tags" },
      { title: "小塑像", href: "/digital-content/figurines" },
    ],
  },
  {
    title: "兑换卡",
    icon: <DockIcon />,
    children: [
      {
        title: "促销",
        href: "/redemption/promotions",
        detailPrefixes: ["/promotion/"],
      },
      { title: "设备礼品卡", href: "/redemption/device-gift-cards" },
      { title: "通用礼品卡", href: "/redemption/general-gift-cards" },
      { title: "小塑像兑换卡", href: "/redemption/figurine-cards" },
    ],
  },
  {
    title: "设备管理",
    icon: <BotIcon />,
    children: [
      { title: "产品系列", href: "/products/series" },
      {
        title: "设备",
        href: "/devices/list",
        detailPrefixes: ["/device/"],
      },
    ],
    detailPrefixes: ["/device-production-plan/"],
  },
  {
    title: "统计分析",
    icon: <ChartLineIcon />,
    children: [
      { title: "角色活跃度", href: "/analytics/character-activity" },
      { title: "设备活跃度", href: "/analytics/device-activity" },
      { title: "日志内容分析", href: "/analytics/log-analysis" },
      { title: "营销分析", href: "/analytics/marketing" },
    ],
  },
  {
    title: "用户反馈",
    icon: <MessagesSquareIcon />,
    children: [
      { title: "心愿单", href: "/feedback/wishlist" },
      { title: "不良信息反馈", href: "/feedback/reports" },
      { title: "订阅邮箱", href: "/feedback/subscriptions" },
    ],
  },
  {
    title: "系统设置",
    icon: <SettingsIcon />,
    children: [
      {
        title: "站内信",
        href: "/settings/notifications",
        detailPrefixes: ["/notification/"],
      },
      { title: "官网配置", href: "/settings/website" },
      { title: "账户管理", href: "/settings/accounts" },
    ],
  },
];

/**
 * 检查路径是否匹配路由（精确匹配、前缀匹配或详情页前缀匹配）
 */
function matchesRoute(pathname: string, route: RouteItem): boolean {
  if (
    route.href &&
    (pathname === route.href || pathname.startsWith(`${route.href}/`))
  ) {
    return true;
  }
  if (route.detailPrefixes?.some((prefix) => pathname.startsWith(prefix))) {
    return true;
  }
  return false;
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
    // 顶级菜单匹配
    if (matchesRoute(pathname, route)) {
      return { current: route.title };
    }
    // 子菜单匹配
    if (route.children) {
      for (const child of route.children) {
        if (matchesRoute(pathname, child)) {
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
    backPath: "/users",
    navs: (id) => [
      { title: "记忆体列表", href: `/user/${id}/memories` },
      { title: "设备列表", href: `/user/${id}/devices` },
      { title: "开通记录", href: `/user/${id}/subscriptions` },
      { title: "潮玩", href: `/user/${id}/figurines` },
      { title: "积分明细", href: `/user/${id}/points` },
    ],
  },
  character: {
    title: "角色详情",
    backPath: "/digital-content/characters",
    navs: (id) => [
      { title: "基本信息", href: `/character/${id}/info` },
      { title: "触发器", href: `/character/${id}/triggers` },
      { title: "小塑像", href: `/character/${id}/figurines` },
    ],
  },
  "chat-theme": {
    title: "聊天主题详情",
    backPath: "/digital-content/chat-themes",
    navs: (id) => [
      { title: "基本信息", href: `/chat-theme/${id}/info` },
      { title: "触发器", href: `/chat-theme/${id}/triggers` },
    ],
  },
  memory: {
    title: "记忆体详情",
    backPath: "/users",
    navs: (id) => [
      { title: "基本信息", href: `/memory/${id}/info` },
      { title: "泡泡屋", href: `/memory/${id}/bubble-house` },
    ],
  },
};
