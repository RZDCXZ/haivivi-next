"use client";

import type { ReactNode } from "react";

import { NavBar, type NavRoute } from "@/components/nav-bar";

const navs: NavRoute[] = [
  { title: "通用礼品卡列表", href: "/redemption/general-gift-cards/cards" },
  { title: "批量创建记录列表", href: "/redemption/general-gift-cards/batches" },
];

export default function GeneralGiftCardsLayout({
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
