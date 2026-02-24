"use client";

import { isEmpty } from "@repo/lib/lang";
import type {
  ColumnFiltersState,
  OnChangeFn,
  PaginationState,
  SortingState,
} from "@tanstack/react-table";
import { useRouter, useSearchParams } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
} from "react";

import {
  type SearchSchema,
  searchToTableQuery,
  tableQueryToSearch,
} from "./helper";

export type UseDataTableUrlSyncOptions = {
  schema?: SearchSchema;
  /** globalFilter 映射到的 URL 参数名 */
  globalFilterParam?: string;
  /** 默认分页大小 */
  defaultPageSize?: number;
};

export type UseDataTableUrlSyncReturn = {
  columnFilters: ColumnFiltersState;
  onColumnFiltersChange: OnChangeFn<ColumnFiltersState>;
  pagination: PaginationState;
  onPaginationChange: OnChangeFn<PaginationState>;
  sorting: SortingState;
  onSortingChange: OnChangeFn<SortingState>;
  globalFilter: string | undefined;
  onGlobalFilterChange: (value: string | undefined) => void;
  pending: boolean;
  refresh: () => void;
};

function parseSearchParams(
  searchParams: URLSearchParams
): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const [key, value] of searchParams.entries()) {
    const existing = result[key];
    if (existing !== undefined) {
      result[key] = Array.isArray(existing)
        ? [...existing, value]
        : [existing, value];
    } else {
      result[key] = value;
    }
  }
  return result;
}

function buildQueryString(data: Record<string, unknown>): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(data)) {
    if (isEmpty(value)) {
      continue;
    }
    if (Array.isArray(value)) {
      for (const v of value) {
        if (!isEmpty(v)) {
          params.append(key, String(v));
        }
      }
    } else {
      params.append(key, String(value));
    }
  }
  return params.toString();
}

/**
 * 客户端分页 DataTable 的 URL 同步 hook
 *
 * 与 useDataTableSearch（服务端分页）的区别：
 * - 使用 replaceState 更新 URL，不触发服务端重新渲染
 * - 不返回 manual* 标志，DataTable 默认使用客户端过滤/分页/排序
 * - 支持 globalFilter ↔ URL 同步
 */
export function useDataTableUrlSync(
  options: UseDataTableUrlSyncOptions = {}
): UseDataTableUrlSyncReturn {
  const { schema, globalFilterParam = "q", defaultPageSize = 10 } = options;

  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentionally parse URL only on mount
  const initialState = useMemo(() => {
    const params = parseSearchParams(searchParams);
    const initialGlobalFilter =
      (params[globalFilterParam] as string) || undefined;

    const { [globalFilterParam]: _, ...rest } = params;
    const tableQuery = searchToTableQuery(rest, schema);

    return {
      columnFilters: tableQuery.columnFilters ?? [],
      pagination: tableQuery.pagination ?? {
        pageIndex: 0,
        pageSize: defaultPageSize,
      },
      sorting: tableQuery.sorting ?? [],
      globalFilter: initialGlobalFilter,
    };
  }, []);

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>(
    initialState.columnFilters
  );
  const [pagination, setPagination] = useState<PaginationState>(
    initialState.pagination
  );
  const [sorting, setSorting] = useState<SortingState>(initialState.sorting);
  const [globalFilter, setGlobalFilter] = useState<string | undefined>(
    initialState.globalFilter
  );

  // Skip the first render — URL already reflects the initial state
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const search = tableQueryToSearch({ columnFilters, pagination, sorting });
    if (globalFilter) {
      search[globalFilterParam] = globalFilter;
    }

    const qs = buildQueryString(search);
    const url = qs
      ? `${window.location.pathname}?${qs}`
      : window.location.pathname;

    window.history.replaceState(null, "", url);
  }, [columnFilters, pagination, sorting, globalFilter, globalFilterParam]);

  const onColumnFiltersChange: OnChangeFn<ColumnFiltersState> = useCallback(
    (updater) => {
      setColumnFilters(updater);
      setPagination((prev) => ({ ...prev, pageIndex: 0 }));
    },
    []
  );

  const onGlobalFilterChange = useCallback((value: string | undefined) => {
    setGlobalFilter(value);
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  }, []);

  const refresh = useCallback(() => {
    startTransition(() => {
      router.refresh();
    });
  }, [router]);

  return {
    columnFilters,
    onColumnFiltersChange,
    pagination,
    onPaginationChange: setPagination,
    sorting,
    onSortingChange: setSorting,
    globalFilter,
    onGlobalFilterChange,
    pending: isPending,
    refresh,
  };
}
