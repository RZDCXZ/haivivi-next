import { BackButton, Card, CardContent, CardHeader, CardTitle } from "@repo/ui";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function NotificationDetailPage({ params }: PageProps) {
  const { id } = await params;

  return (
    <div className="flex h-full flex-col">
      {/* 头部 */}
      <div className="flex items-center justify-between border-b px-4 py-3">
        <h1 className="font-semibold text-lg">
          站内信详情
          <span className="ml-2 text-muted-foreground">#{id}</span>
        </h1>
        <BackButton defaultPath="/settings/notifications" />
      </div>

      {/* 内容区 */}
      <div className="flex-1 overflow-auto p-4">
        {/* 基本信息卡片 */}
        <Card>
          <CardHeader>
            <CardTitle>基本信息</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <div>
                <div className="text-muted-foreground text-sm">站内信 ID</div>
                <div className="font-medium">{id}</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm">标题</div>
                <div className="font-medium">示例站内信</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm">发送状态</div>
                <div className="font-medium">已发送</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm">发送时间</div>
                <div className="font-medium">2024-01-15 10:30:00</div>
              </div>
            </div>
            <div>
              <div className="text-muted-foreground text-sm">内容</div>
              <div className="font-medium">
                这是站内信的内容占位文本，用于展示详情页的基本布局结构。
                实际开发时会替换为真实的站内信内容。
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
