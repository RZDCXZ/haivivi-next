"use client";

import { BackButton, InterceptedWrapper } from "@repo/ui";
import { useParams } from "next/navigation";
import type { ReactNode } from "react";

import { NavBar } from "@/components/nav-bar";
import { detailNavs } from "../../../routes";

const config = detailNavs.voice;

export default function VoiceDetailLayout({
  children,
}: {
  children: ReactNode;
}) {
  const params = useParams();
  const id = params.id as string;
  const navs = config.navs(id);

  return (
    <InterceptedWrapper pathPrefix="/voice/">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <h1 className="font-semibold text-lg">
            {config.title}
            <span className="ml-2 text-muted-foreground">#{id}</span>
          </h1>
          <BackButton defaultPath={config.backPath} />
        </div>

        <div className="flex-1 overflow-auto p-4">
          <div className="flex flex-col gap-4">
            <NavBar routes={navs} />
            {children}
          </div>
        </div>
      </div>
    </InterceptedWrapper>
  );
}
