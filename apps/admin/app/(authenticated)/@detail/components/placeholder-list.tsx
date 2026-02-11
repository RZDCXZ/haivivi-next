import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@repo/ui/components/shadcn/table";

type PlaceholderListProps = {
  columns?: string[];
};

const defaultColumns = ["ID", "名称", "状态", "创建时间", "操作"];

const mockData = [
  {
    id: "001",
    name: "示例数据 1",
    status: "正常",
    createdAt: "2024-01-15 10:30:00",
  },
  {
    id: "002",
    name: "示例数据 2",
    status: "待审核",
    createdAt: "2024-01-16 14:20:00",
  },
  {
    id: "003",
    name: "示例数据 3",
    status: "正常",
    createdAt: "2024-01-17 09:15:00",
  },
];

export function PlaceholderList({
  columns = defaultColumns,
}: PlaceholderListProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          {columns.map((col) => (
            <TableHead key={col}>{col}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {mockData.map((row) => (
          <TableRow key={row.id}>
            <TableCell>{row.id}</TableCell>
            <TableCell>{row.name}</TableCell>
            <TableCell>{row.status}</TableCell>
            <TableCell>{row.createdAt}</TableCell>
            <TableCell>
              <span className="cursor-pointer text-primary hover:underline">
                查看
              </span>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
