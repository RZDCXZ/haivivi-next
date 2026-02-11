import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui";

export default function DeviceActivityDistributionPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>设备在线分布</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex h-64 items-center justify-center rounded-lg border border-dashed">
          <div className="text-center text-muted-foreground">
            <p className="font-medium text-lg">图表占位区域</p>
            <p className="text-sm">设备在线分布图</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
