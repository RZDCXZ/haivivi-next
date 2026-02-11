import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui";

export default function MemoryBubbleHousePage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>泡泡屋</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex h-64 items-center justify-center rounded-lg border border-dashed">
          <div className="text-center text-muted-foreground">
            <p className="font-medium text-lg">泡泡屋数据</p>
            <p className="text-sm">这是泡泡屋数据表的占位内容区域</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
