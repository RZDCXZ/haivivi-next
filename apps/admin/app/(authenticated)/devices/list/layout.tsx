"use client";

import { NavBar, type NavRoute } from "@repo/ui";
import type { ReactNode } from "react";

const navs: NavRoute[] = [
  { title: "设备列表", href: "/devices/list/devices" },
  { title: "设备生产计划列表", href: "/devices/list/plans" },
];

export default function DevicesListLayout({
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
