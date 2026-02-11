"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useRef, useState, useTransition } from "react";

import { isEmpty } from "@repo/lib/lang";

import { useUpdateEffect } from "./use-update-effect";

type UseSearchOptions = {
  /** 是否在参数变化时滚动到页面顶部，默认为 false */
  scroll?: boolean;
};

type SetSearch<T> = {
  (params: Partial<T>): void;
  (updater: (old: T) => Partial<T>): void;
};

/**
 * 将 URLSearchParams 转换为普通对象，支持多值参数
 */
function parseSearchParams(searchParams: URLSearchParams): Record<string, any> {
  const result: Record<string, any> = {};
  searchParams.forEach((value, key) => {
    if (result[key]) {
      if (Array.isArray(result[key])) {
        result[key].push(value);
      } else {
        result[key] = [result[key], value];
      }
    } else {
      result[key] = value;
    }
  });
  return result;
}

/**
 * 生成查询字符串，过滤空值，支持数组参数
 */
function generateQueryString(data: Record<string, any>): string {
  const params = new URLSearchParams();

  Object.entries(data).forEach(([key, value]) => {
    if (isEmpty(value)) return;

    if (Array.isArray(value)) {
      value.forEach((v) => {
        if (!isEmpty(v)) params.append(key, String(v));
      });
    } else {
      params.append(key, String(value));
    }
  });

  return params.toString();
}

/**
 * useSearch Hook
 *
 * 用于处理 URL 搜索参数的 React Hook
 *
 * @example
 * const [search, setSearch, pending] = useSearch<{ page: number; q: string }>();
 *
 * // 直接设置
 * setSearch({ page: 2 });
 *
 * // 使用 updater 函数
 * setSearch((old) => ({ page: old.page + 1 }));
 */
export function useSearch<T extends Record<string, any>>(
  options: UseSearchOptions = {}
): [T, SetSearch<T>, boolean] {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const { scroll = false } = options;
  const searchParams = useSearchParams();

  const [search, setSearchState] = useState<T>(
    () => parseSearchParams(searchParams) as T
  );

  // 用于标记是否是内部触发的 URL 变化，避免重复执行
  const isInternalUpdate = useRef(false);

  // 监听外部 URL 变化（如浏览器前进/后退）并同步到 state
  // 使用 toString() 确保只有参数真正变化时才触发
  useUpdateEffect(() => {
    // 跳过内部触发的 URL 变化
    if (isInternalUpdate.current) {
      isInternalUpdate.current = false;
      return;
    }
    setSearchState(parseSearchParams(searchParams) as T);
  }, [searchParams.toString()]);

  // 使用 ref 存储最新的 search 状态，用于在 setSearch 中计算新值
  const searchRef = useRef(search);
  searchRef.current = search;

  const setSearch = useCallback(
    (paramsOrUpdater: Partial<T> | ((old: T) => Partial<T>)) => {
      const prev = searchRef.current;
      const newParams =
        typeof paramsOrUpdater === "function"
          ? paramsOrUpdater(prev)
          : paramsOrUpdater;

      const merged = { ...prev, ...newParams } as T;

      // 标记为内部更新
      isInternalUpdate.current = true;

      // 更新状态
      setSearchState(merged);

      // 更新路由（在 state updater 外部执行）
      const queryString = generateQueryString(merged);
      startTransition(() => router.push(`?${queryString}`, { scroll }));
    },
    [router, scroll]
  );

  return [search, setSearch, isPending];
}
