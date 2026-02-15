import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui";

export default function ChatTopicInfoPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>聊天主题详细信息</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex h-64 items-center justify-center rounded-lg border border-dashed">
          <div className="text-center text-muted-foreground">
            <p className="font-medium text-lg">聊天主题详细信息</p>
            <p className="text-sm">这是聊天主题详细信息的占位内容区域</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
