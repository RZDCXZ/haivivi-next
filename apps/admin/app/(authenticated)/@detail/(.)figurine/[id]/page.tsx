"use client";

import { BackButton, InterceptedWrapper } from "@repo/ui";
import { useParams } from "next/navigation";

export default function FigurineDetailPage() {
  const params = useParams();
  const id = params.id as string;

  return (
    <InterceptedWrapper pathPrefix="/figurine/">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <h1 className="font-semibold text-lg">
            小塑像详情
            <span className="ml-2 text-muted-foreground">#{id}</span>
          </h1>
          <BackButton defaultPath="/digital-content/figurines" />
        </div>
        <div className="flex flex-1 items-center justify-center p-4 text-muted-foreground">
          详情页开发中
        </div>
      </div>
    </InterceptedWrapper>
  );
}
