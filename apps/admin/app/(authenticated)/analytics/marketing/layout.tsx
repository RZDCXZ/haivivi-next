"use client";

import type { ReactNode } from "react";

import { NavBar, type NavRoute } from "@/components/nav-bar";

const navs: NavRoute[] = [
  { title: "营销转化漏斗", href: "/analytics/marketing/funnel" },
  { title: "渠道效果分析", href: "/analytics/marketing/channel" },
];

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <NavBar routes={navs} />
      {children}
    </div>
  );
}
