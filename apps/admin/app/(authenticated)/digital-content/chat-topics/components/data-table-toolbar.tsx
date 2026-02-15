"use client";

import type { ChatTopic } from "@repo/services/haivivi";
import {
  Button,
  DataTableMoreButton,
  DataTableRefresh,
  DataTableResetButton,
  DataTableViewOptions,
  SearchInput,
  Switch,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  useTableFilters,
} from "@repo/ui";
import { useUpdateEffect } from "@repo/ui/hooks/use-update-effect";
import type { Table } from "@tanstack/react-table";
import { PlusIcon } from "lucide-react";
import { useState } from "react";

import { PublishedFacetedFilter } from "@/features/common";
import { RoleFacetedFilter } from "@/features/role";
import { searchSchema } from "../schema";
import { MoreFilterSheet } from "./sheet";

const fieldMap: Record<string, string> = {
  roles: "角色",
  isPublished: "是否上架",
};

// 搜索框字段已在工具栏直接展示，不在更多按钮中重复显示
const excludedColumns = ["q", "isBuiltin"];

type DataTableToolbarProps = {
  table: Table<ChatTopic>;
};

export function DataTableToolbar({ table }: DataTableToolbarProps) {
  const { filters, setFilters } = useTableFilters(table, searchSchema);
  const [searchValue, setSearchValue] = useState(filters.q ?? "");

  useUpdateEffect(() => {
    setSearchValue(filters.q ?? "");
  }, [filters.q]);

  const handleSearch = (value: string) => {
    setFilters({ q: value || undefined });
  };

  const handleBuiltinToggle = (checked: boolean) => {
    setFilters({ isBuiltin: checked ? true : undefined });
  };

  const handleReset = () => {
    setFilters({
      q: undefined,
      roles: undefined,
      isPublished: undefined,
    });
    setSearchValue("");
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <SearchInput
          className="h-8 w-[220px] xl:w-[270px]"
          onSearch={handleSearch}
          onValueChange={setSearchValue}
          placeholder="请输入名称"
          value={searchValue}
        />

        {/* 角色筛选 - 大屏显示 */}
        <div className="hidden 2xl:flex">
          <RoleFacetedFilter column={table.getColumn("roles")} />
        </div>

        {/* 是否上架筛选 - 大屏显示 */}
        <div className="hidden 2xl:flex">
          <PublishedFacetedFilter column={table.getColumn("isPublished")} />
        </div>

        {/* 更多筛选 - 仅小屏显示，2xl 以上内联筛选器已全部展示 */}
        <div className="2xl:hidden">
          <MoreFilterSheet table={table}>
            <DataTableMoreButton
              excludes={excludedColumns}
              fieldMap={fieldMap}
              table={table}
            />
          </MoreFilterSheet>
        </div>

        <DataTableResetButton
          excludes={["isBuiltin"]}
          onReset={handleReset}
          table={table}
        />
      </div>

      <div className="-space-x-1 flex items-center">
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="flex items-center px-2">
              <Switch
                checked={filters.isBuiltin === true}
                onCheckedChange={handleBuiltinToggle}
              />
            </div>
          </TooltipTrigger>
          <TooltipContent>仅展示内置聊天主题</TooltipContent>
        </Tooltip>

        <Button className="h-8 w-8" size="icon" title="新增" variant="ghost">
          <PlusIcon
            className="size-4 text-foreground/80 hover:text-foreground"
            strokeWidth={1.5}
          />
        </Button>

        <DataTableRefresh table={table} />
        <DataTableViewOptions table={table} />
      </div>
    </div>
  );
}
