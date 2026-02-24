"use client";

import type { ReactNode } from "react";

import { SideNav, type SideNavRoute } from "@/components/side-nav";

const navs: SideNavRoute[] = [
  { title: "首页", href: "/settings/website/config/home" },
  { title: "产品详情", href: "/settings/website/config/product" },
  { title: "应用下载", href: "/settings/website/config/download" },
  { title: "关于我们", href: "/settings/website/config/about" },
  { title: "支持中心", href: "/settings/website/config/support" },
  { title: "shop链接", href: "/settings/website/config/shop" },
  { title: "协议设置", href: "/settings/website/config/agreement" },
];

export default function WebsiteConfigLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="space-y-4">
      {/* 头部标题和描述 */}
      <div>
        <h2 className="font-semibold text-lg">配置</h2>
        <p className="text-muted-foreground text-sm">
          管理员可以为网页端和移动端配置相关信息内容，注意：配置结束后需要发布才能生效
        </p>
      </div>

      {/* SideNav 布局 */}
      <div className="flex">
        <div className="w-[200px] shrink-0">
          <SideNav routes={navs} />
        </div>
        <div className="min-w-0 flex-1 p-6">{children}</div>
      </div>
    </div>
  );
}
