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
    id: "W001",
    content: "希望增加更多角色",
    userId: "U001",
    userName: "用户A",
    status: "待处理",
    createdAt: "2024-01-15 10:30:00",
  },
  {
    id: "W002",
    content: "希望支持自定义主题",
    userId: "U002",
    userName: "用户B",
    status: "已采纳",
    createdAt: "2024-01-16 14:20:00",
  },
  {
    id: "W003",
    content: "希望增加歌曲播放列表",
    userId: "U003",
    userName: "用户C",
    status: "已拒绝",
    createdAt: "2024-01-17 09:15:00",
  },
];

export default function WishlistPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>心愿单列表</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>内容</TableHead>
              <TableHead>提交用户</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>提交时间</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockData.map((row) => (
              <TableRow key={row.id}>
                <TableCell>{row.id}</TableCell>
                <TableCell>{row.content}</TableCell>
                <TableCell>
                  <DetailLink
                    className="text-primary hover:underline"
                    href={`/user/${row.userId}`}
                  >
                    {row.userName}
                  </DetailLink>
                </TableCell>
                <TableCell>{row.status}</TableCell>
                <TableCell>{row.createdAt}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
