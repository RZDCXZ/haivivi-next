"use client";

import type { ReactNode } from "react";

import { NavBar, type NavRoute } from "@/components/nav-bar";

const navs: NavRoute[] = [
  { title: "配置", href: "/settings/website/config" },
  { title: "文档", href: "/settings/website/docs" },
];

export default function WebsiteSettingsLayout({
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
