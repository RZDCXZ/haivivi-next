import { BackButton, Card, CardContent, CardHeader, CardTitle } from "@repo/ui";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function DeviceDetailPage({ params }: PageProps) {
  const { id } = await params;

  return (
    <div className="flex h-full flex-col">
      {/* 头部 */}
      <div className="flex items-center justify-between border-b px-4 py-3">
        <h1 className="font-semibold text-lg">
          设备详情
          <span className="ml-2 text-muted-foreground">#{id}</span>
        </h1>
        <BackButton defaultPath="/devices/list" />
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
                <div className="text-muted-foreground text-sm">设备 ID</div>
                <div className="font-medium">{id}</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm">设备名称</div>
                <div className="font-medium">示例设备</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm">设备型号</div>
                <div className="font-medium">Model-A</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm">状态</div>
                <div className="font-medium">在线</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm">固件版本</div>
                <div className="font-medium">v1.2.3</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm">绑定用户</div>
                <div className="font-medium">示例用户</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm">激活时间</div>
                <div className="font-medium">2024-01-15 10:30:00</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm">最后在线</div>
                <div className="font-medium">2024-01-20 14:25:00</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
