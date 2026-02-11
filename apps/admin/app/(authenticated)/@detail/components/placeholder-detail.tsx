import { BackButton, Card, CardContent, CardHeader, CardTitle } from "@repo/ui";
import type { ReactNode } from "react";

type PlaceholderDetailProps = {
  title: string;
  id?: string;
  defaultBackPath?: string;
  tabs?: ReactNode;
};

export function PlaceholderDetail({
  title,
  id,
  defaultBackPath,
  tabs,
}: PlaceholderDetailProps) {
  return (
    <div className="flex h-full flex-col">
      {/* 头部 */}
      <div className="flex items-center gap-4 border-b px-4 py-3">
        <BackButton defaultPath={defaultBackPath} />
        <h1 className="font-semibold text-lg">
          {title}
          {id && <span className="ml-2 text-muted-foreground">#{id}</span>}
        </h1>
      </div>

      {/* 内容区 */}
      <div className="flex-1 overflow-auto p-4">
        <Card>
          <CardHeader>
            <CardTitle>基本信息</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-muted-foreground text-sm">ID</div>
                <div className="font-medium">{id || "—"}</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm">创建时间</div>
                <div className="font-medium">2024-01-15 10:30:00</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm">状态</div>
                <div className="font-medium">正常</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm">更新时间</div>
                <div className="font-medium">2024-01-20 14:25:00</div>
              </div>
            </div>
            <div>
              <div className="text-muted-foreground text-sm">描述</div>
              <div className="font-medium">
                这是一段占位描述文本，用于展示详情页的基本布局结构。
                实际开发时会替换为真实的业务数据。
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs 区域 */}
        {tabs && <div className="mt-4">{tabs}</div>}
      </div>
    </div>
  );
}
