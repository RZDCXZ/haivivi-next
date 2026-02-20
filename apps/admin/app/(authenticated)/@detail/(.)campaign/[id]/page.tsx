"use client";

import { BackButton, InterceptedWrapper } from "@repo/ui";
import { useParams } from "next/navigation";

export default function CampaignDetailPage() {
  const params = useParams();
  const id = params.id as string;

  return (
    <InterceptedWrapper pathPrefix="/campaign/">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <h1 className="font-semibold text-lg">
            促销详情
            <span className="ml-2 text-muted-foreground">#{id}</span>
          </h1>
          <BackButton defaultPath="/redemption/campaigns" />
        </div>
        <div className="flex flex-1 items-center justify-center p-4 text-muted-foreground">
          详情页开发中
        </div>
      </div>
    </InterceptedWrapper>
  );
}
