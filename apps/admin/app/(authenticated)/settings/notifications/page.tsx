import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@repo/ui/components/shadcn/table";

import { DetailLink } from "../../@detail/components";

const mockData = [
  {
    id: "N001",
    title: "系统升级通知",
    target: "全部用户",
    status: "已发送",
    createdAt: "2024-01-15 10:30:00",
  },
  {
    id: "N002",
    title: "新功能上线",
    target: "VIP用户",
    status: "已发送",
    createdAt: "2024-01-16 14:20:00",
  },
  {
    id: "N003",
    title: "活动通知",
    target: "全部用户",
    status: "草稿",
    createdAt: "2024-01-17 09:15:00",
  },
];

export default function NotificationsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>站内信列表</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>标题</TableHead>
              <TableHead>目标用户</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>创建时间</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockData.map((row) => (
              <TableRow key={row.id}>
                <TableCell>{row.id}</TableCell>
                <TableCell>{row.title}</TableCell>
                <TableCell>{row.target}</TableCell>
                <TableCell>{row.status}</TableCell>
                <TableCell>{row.createdAt}</TableCell>
                <TableCell>
                  <DetailLink
                    className="text-primary hover:underline"
                    href={`/notification/${row.id}`}
                  >
                    查看
                  </DetailLink>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
