"use client";

import {
  BackButton,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  InterceptedWrapper,
} from "@repo/ui";
import { useParams } from "next/navigation";
import type { ReactNode } from "react";

import { NavBar } from "@/components/nav-bar";
import { detailNavs } from "../../../routes";

const config = detailNavs.memory;

export default function MemoryDetailLayout({
  children,
}: {
  children: ReactNode;
}) {
  const params = useParams();
  const id = params.id as string;
  const navs = config.navs(id);

  return (
    <InterceptedWrapper pathPrefix="/memory/" zIndex={42}>
      <div className="flex h-full flex-col">
        {/* 头部 */}
        <div className="flex items-center justify-between border-b px-4 py-3">
          <h1 className="font-semibold text-lg">
            {config.title}
            <span className="ml-2 text-muted-foreground">#{id}</span>
          </h1>
          <BackButton defaultPath={config.backPath} />
        </div>

        {/* 内容区 */}
        <div className="flex-1 overflow-auto p-4">
          {/* 基本信息卡片 */}
          <Card className="mb-4">
            <CardHeader>
              <CardTitle>基本信息</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                <div>
                  <div className="text-muted-foreground text-sm">记忆体 ID</div>
                  <div className="font-medium">{id}</div>
                </div>
                <div>
                  <div className="text-muted-foreground text-sm">名称</div>
                  <div className="font-medium">示例记忆体</div>
                </div>
                <div>
                  <div className="text-muted-foreground text-sm">关联角色</div>
                  <div className="font-medium">角色A</div>
                </div>
                <div>
                  <div className="text-muted-foreground text-sm">创建时间</div>
                  <div className="font-medium">2024-01-15 10:30:00</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tabs 区域 */}
          <div className="flex flex-col gap-4">
            <NavBar routes={navs} />
            {children}
          </div>
        </div>
      </div>
    </InterceptedWrapper>
  );
}
