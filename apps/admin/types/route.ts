import type { ReactNode } from "react";

export type RouteItem = {
  title: string;
  icon?: ReactNode;
  href?: string;
  children?: RouteItem[];
  /**
   * 详情页 URL 前缀列表，用于面包屑匹配
   * 如 ["/user/", "/memory/"] 匹配 "/user/U003/memories" 等详情页路径
   */
  detailPrefixes?: string[];
};
