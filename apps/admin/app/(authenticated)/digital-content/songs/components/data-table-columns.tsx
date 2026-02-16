"use client";

import { ymdhms } from "@repo/lib/lang";
import type { SongWithIncludes } from "@repo/services/haivivi";
import {
  Badge,
  Checkbox,
  type ColumnDef,
  createColumnHelper,
  Switch,
} from "@repo/ui";

import { DataTableRowActions } from "./data-table-row-actions";

/** Song 行数据，包含关联的 albums */
export type SongRow = SongWithIncludes<{ albums: true }>;

const columnHelper = createColumnHelper<SongRow>();

export const columns = [
  columnHelper.display({
    id: "select",
    header: ({ table }) => (
      <Checkbox
        aria-label="全选"
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        aria-label="选择行"
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
      />
    ),
    meta: { width: 40 },
    enableHiding: false,
  }),
  columnHelper.accessor("title", {
    header: "名称",
    cell: ({ getValue }) => getValue(),
    enableHiding: true,
  }),
  columnHelper.accessor("tags", {
    header: "标签",
    cell: ({ getValue }) => {
      const tags = getValue();
      return (
        <div className="flex gap-1">
          {tags.map((tag) => (
            <Badge
              className="rounded-md px-4 py-[3px]"
              key={tag}
              variant="secondary"
            >
              {tag}
            </Badge>
          ))}
        </div>
      );
    },
    enableHiding: true,
    enableColumnFilter: true,
    filterFn: (row, _columnId, filterValue: string[]) => {
      if (!filterValue || filterValue.length === 0) {
        return true;
      }
      const tags = row.getValue<string[]>("tags");
      return filterValue.some((v) => tags.includes(v));
    },
  }),
  columnHelper.accessor("author", {
    header: "作者",
    cell: ({ getValue }) => getValue(),
    enableHiding: true,
  }),
  columnHelper.accessor("albums", {
    header: "关联专辑",
    cell: ({ getValue }) => {
      const albums = getValue();
      return (
        <span title={albums.map((a) => a.title).join("、")}>
          {albums.length}
        </span>
      );
    },
    enableHiding: true,
  }),
  columnHelper.accessor("updatedAt", {
    header: "更新时间",
    cell: ({ getValue }) => ymdhms(getValue()),
    enableHiding: true,
  }),
  columnHelper.accessor("status", {
    header: () => <div className="text-center">是否上架</div>,
    meta: { displayName: "是否上架", width: 80 },
    cell: ({ getValue }) => (
      <div className="flex w-full justify-center">
        <Switch
          checked={getValue() === "put"}
          className="pointer-events-none"
        />
      </div>
    ),
    enableHiding: true,
    enableColumnFilter: true,
  }),
  columnHelper.display({
    id: "actions",
    header: "操作",
    meta: { width: 60 },
    cell: ({ row }) => <DataTableRowActions row={row} />,
  }),
] as ColumnDef<SongRow>[];
