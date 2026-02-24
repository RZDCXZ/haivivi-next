"use client";

import type { ReactNode } from "react";

import { NavBar, type NavRoute } from "@/components/nav-bar";

const navs: NavRoute[] = [
  { title: "日志趋势分析", href: "/analytics/log-analysis/trend" },
  { title: "日志内容分类", href: "/analytics/log-analysis/category" },
];

export default function LogAnalysisLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4">
      <NavBar routes={navs} />
      {children}
    </div>
  );
}
