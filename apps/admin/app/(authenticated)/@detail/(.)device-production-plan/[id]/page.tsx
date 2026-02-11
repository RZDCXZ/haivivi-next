import { BackButton, Card, CardContent, CardHeader, CardTitle } from "@repo/ui";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function DeviceProductionPlanDetailPage({
  params,
}: PageProps) {
  const { id } = await params;

  return (
    <div className="flex h-full flex-col">
      {/* 头部 */}
      <div className="flex items-center justify-between border-b px-4 py-3">
        <h1 className="font-semibold text-lg">
          设备生产计划详情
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
                <div className="text-muted-foreground text-sm">计划 ID</div>
                <div className="font-medium">{id}</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm">计划名称</div>
                <div className="font-medium">示例生产计划</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm">设备型号</div>
                <div className="font-medium">Model-A</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm">计划数量</div>
                <div className="font-medium">1000</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm">已生产</div>
                <div className="font-medium">500</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm">状态</div>
                <div className="font-medium">生产中</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm">开始时间</div>
                <div className="font-medium">2024-01-15 10:30:00</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm">预计完成</div>
                <div className="font-medium">2024-02-15 10:30:00</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
