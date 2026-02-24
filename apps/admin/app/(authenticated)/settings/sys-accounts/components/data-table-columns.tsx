"use client";

import { type ColumnDef, createColumnHelper } from "@repo/next-table";
import type { User } from "@repo/services/auth";
import { Badge } from "@repo/ui";

import { ActiveSwitch } from "@/features/sys-account";
import { Roles } from "@/features/sys-account/role";
import { updateUserAction } from "../actions";
import { DataTableRowActions } from "./data-table-row-actions";

const roleLabelsMap = Object.fromEntries(Roles.map((r) => [r.value, r.label]));

const columnHelper = createColumnHelper<User>();

export const columns = [
  columnHelper.accessor("username", {
    header: "账号",
    enableGlobalFilter: true,
    enableHiding: true,
  }),
  columnHelper.accessor("name", {
    header: "昵称",
    enableGlobalFilter: true,
    enableHiding: true,
  }),
  columnHelper.accessor("phone", {
    header: "手机号",
    cell: ({ getValue }) => getValue() || "--",
    enableGlobalFilter: true,
    enableHiding: true,
  }),
  columnHelper.accessor("roles", {
    header: "角色",
    cell: ({ getValue }) => {
      const roles = getValue();
      if (!roles || roles.length === 0) {
        return <span className="text-muted-foreground text-sm">--</span>;
      }
      return (
        <div className="flex flex-wrap gap-1">
          {roles.map((role) => (
            <Badge className="rounded-md" key={role} variant="secondary">
              {roleLabelsMap[role] ?? role}
            </Badge>
          ))}
        </div>
      );
    },
    enableGlobalFilter: false,
    enableHiding: true,
    getUniqueValues: (row) => row.roles,
    filterFn: (row, _id, filterValue: string[]) => {
      const roles = row.getValue<string[]>("roles");
      return filterValue.some((v) => roles.includes(v));
    },
  }),
  columnHelper.accessor("email", {
    header: "邮箱",
    cell: ({ getValue }) => getValue() || "--",
    enableGlobalFilter: false,
    enableHiding: true,
  }),
  columnHelper.accessor("active", {
    header: () => <div className="text-center">是否启用</div>,
    meta: { displayName: "是否启用", width: 100 },
    cell: ({ getValue, row }) => (
      <div className="flex w-full justify-center">
        <ActiveSwitch
          checked={getValue() ?? false}
          onToggle={(checked) =>
            updateUserAction(row.original.id, { active: checked })
          }
        />
      </div>
    ),
    enableGlobalFilter: false,
    enableHiding: true,
    filterFn: (row, _id, filterValue) => row.getValue("active") === filterValue,
  }),
  columnHelper.display({
    id: "actions",
    header: "操作",
    meta: { width: 60 },
    cell: ({ row }) => <DataTableRowActions row={row} />,
  }),
] as ColumnDef<User>[];
