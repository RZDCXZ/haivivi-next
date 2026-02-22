"use client";

import type { User } from "@repo/services/auth";
import {
  DataTableAddButton,
  DataTableMoreButton,
  DataTableRefreshButton,
  DataTableResetButton,
  DataTableViewOptions,
  SearchInput,
} from "@repo/ui";
import { useUpdateEffect } from "@repo/ui/hooks/use-update-effect";
import type { Table } from "@tanstack/react-table";
import { useState } from "react";

import { ActiveFacetedFilter, RoleFacetedFilter } from "@/features/sys-account";
import { MoreFilterSheet } from "./sheet";

const fieldMap: Record<string, string> = {
  roles: "角色",
  active: "是否启用",
};

const excludedColumns = ["q"];

type DataTableToolbarProps = {
  table: Table<User>;
};

export function DataTableToolbar({ table }: DataTableToolbarProps) {
  const globalFilter = (table.getState().globalFilter as string) ?? "";
  const [searchValue, setSearchValue] = useState(globalFilter);

  useUpdateEffect(() => {
    setSearchValue(globalFilter);
  }, [globalFilter]);

  const handleSearch = (value: string) => {
    table.setGlobalFilter(value || undefined);
  };

  const handleReset = () => {
    table.setGlobalFilter(undefined);
    setSearchValue("");
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <SearchInput
          className="h-8 w-55 xl:w-67.5"
          onSearch={handleSearch}
          onValueChange={setSearchValue}
          placeholder="请输入账号或手机号"
          value={searchValue}
        />

        <div className="hidden 2xl:flex">
          <RoleFacetedFilter column={table.getColumn("roles")} />
        </div>

        <div className="hidden 2xl:flex">
          <ActiveFacetedFilter column={table.getColumn("active")} />
        </div>

        <div className="2xl:hidden">
          <MoreFilterSheet table={table}>
            <DataTableMoreButton
              excludes={excludedColumns}
              fieldMap={fieldMap}
              table={table}
            />
          </MoreFilterSheet>
        </div>

        <DataTableResetButton onReset={handleReset} table={table} />
      </div>

      <div className="-space-x-1 flex items-center">
        <DataTableAddButton />
        <DataTableRefreshButton table={table} />
        <DataTableViewOptions table={table} />
      </div>
    </div>
  );
}
