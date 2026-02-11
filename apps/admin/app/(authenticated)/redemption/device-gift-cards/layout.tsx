"use client";

import { NavBar, type NavRoute } from "@repo/ui";
import type { ReactNode } from "react";

const navs: NavRoute[] = [
  { title: "设备礼品卡列表", href: "/redemption/device-gift-cards/cards" },
  { title: "批量创建记录列表", href: "/redemption/device-gift-cards/batches" },
];

export default function DeviceGiftCardsLayout({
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
