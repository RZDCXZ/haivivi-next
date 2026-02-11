"use client";

import { NavBar, type NavRoute } from "@repo/ui";
import type { ReactNode } from "react";

const navs: NavRoute[] = [
  { title: "角色活跃度趋势", href: "/analytics/character-activity/trend" },
  { title: "角色使用排行", href: "/analytics/character-activity/ranking" },
];

export default function CharacterActivityLayout({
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
