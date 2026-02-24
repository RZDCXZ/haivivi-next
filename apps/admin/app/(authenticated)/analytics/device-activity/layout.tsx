"use client";

import type { ReactNode } from "react";

import { NavBar, type NavRoute } from "@/components/nav-bar";

const navs: NavRoute[] = [
  { title: "设备活跃度趋势", href: "/analytics/device-activity/trend" },
  { title: "设备在线分布", href: "/analytics/device-activity/distribution" },
];

export default function DeviceActivityLayout({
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
