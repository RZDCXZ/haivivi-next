import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui";

type PlaceholderCardProps = {
  title?: string;
};

export function PlaceholderCard({ title = "内容区域" }: PlaceholderCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-muted-foreground text-sm">字段 1</div>
              <div className="font-medium">占位数据</div>
            </div>
            <div>
              <div className="text-muted-foreground text-sm">字段 2</div>
              <div className="font-medium">占位数据</div>
            </div>
          </div>
          <div>
            <div className="text-muted-foreground text-sm">备注</div>
            <div className="font-medium text-muted-foreground">
              这是一段占位文本，用于展示卡片内容区域的布局。
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
