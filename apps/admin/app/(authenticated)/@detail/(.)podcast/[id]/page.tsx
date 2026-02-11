import { BackButton, Card, CardContent, CardHeader, CardTitle } from "@repo/ui";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function PodcastDetailPage({ params }: PageProps) {
  const { id } = await params;

  return (
    <div className="flex h-full flex-col">
      {/* 头部 */}
      <div className="flex items-center justify-between border-b px-4 py-3">
        <h1 className="font-semibold text-lg">
          播客详情
          <span className="ml-2 text-muted-foreground">#{id}</span>
        </h1>
        <BackButton defaultPath="/digital-content/podcasts" />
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
                <div className="text-muted-foreground text-sm">播客 ID</div>
                <div className="font-medium">{id}</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm">播客名称</div>
                <div className="font-medium">示例播客</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm">节目数量</div>
                <div className="font-medium">0</div>
              </div>
              <div>
                <div className="text-muted-foreground text-sm">创建时间</div>
                <div className="font-medium">—</div>
              </div>
            </div>
            <div>
              <div className="text-muted-foreground text-sm">描述</div>
              <div className="font-medium">
                这是一段播客描述占位文本，用于展示详情页的基本布局结构。
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
