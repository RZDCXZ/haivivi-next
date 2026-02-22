"use client";

import type {
  RenderNodeItemProps,
  TreeNodeData,
} from "@repo/ui/components/tree";
import { getNodesByKeys, TreeCommand } from "@repo/ui/components/tree";
import { cn } from "@repo/ui/lib/utils";
import type { MouseEvent, ReactNode } from "react";
import { useCallback, useMemo, useState } from "react";

import { Popover, PopoverContent, PopoverTrigger } from "../shadcn/popover";
import { SelectLoading } from "./select-loading";
import { SelectValues } from "./select-values";
import type { SelectOption } from "./types";

export type TreeSelectValue<TMultiple extends boolean> = TMultiple extends true
  ? string[]
  : string | null;

export type TreeSelectProps<
  TData = unknown,
  TMultiple extends boolean = false,
> = {
  data: TreeNodeData<TData>[];
  multiple?: TMultiple;
  value?: TreeSelectValue<TMultiple>;
  onChange?: (value: TreeSelectValue<TMultiple>) => void;

  placeholder?: string;
  searchPlaceholder?: string;
  className?: string;
  contentClassName?: string;
  disabled?: boolean;
  clearable?: boolean;
  loading?: boolean;
  loadingText?: string;
  onClear?: () => void;
  onDropdownVisibleChange?: (visible: boolean) => void;

  defaultExpandAll?: boolean;
  defaultExpandedKeys?: string[];
  filterTreeNode?: (node: TreeNodeData<TData>, searchValue: string) => boolean;
  renderNodeItem?: (props: RenderNodeItemProps<TData>) => ReactNode;
  isNodeSelectable?: (node: TreeNodeData<TData>) => boolean;
  onNodeClick?: (node: TreeNodeData<TData>, event: MouseEvent) => void;
  getDisplayValue?: (node: TreeNodeData<TData>) => string;
  tagRender?: TMultiple extends true
    ? (node: TreeNodeData<TData>, onRemove: () => void) => ReactNode
    : never;
};

export function TreeSelect<TData = unknown, TMultiple extends boolean = false>({
  placeholder = "请选择",
  searchPlaceholder = "搜索选项...",
  className,
  contentClassName,
  disabled = false,
  clearable = true,
  loading = false,
  loadingText = "加载中...",
  tagRender,
  getDisplayValue,
  onClear,
  onDropdownVisibleChange,
  value,
  onChange,
  multiple,
  onNodeClick,
  data,
  defaultExpandAll,
  defaultExpandedKeys,
  filterTreeNode,
  renderNodeItem,
  isNodeSelectable,
}: TreeSelectProps<TData, TMultiple>) {
  const [open, setOpen] = useState(false);

  const selectedOptions = useMemo(() => {
    let selectedKeys: string[] = [];
    if (multiple) {
      selectedKeys = (Array.isArray(value) ? value : []) as string[];
    } else if (typeof value === "string") {
      selectedKeys = [value];
    }

    const nodes = getNodesByKeys(data, selectedKeys);
    return nodes.map(
      (node): SelectOption<string> => ({
        label: node.name,
        value: node.key,
        key: node.key,
      })
    );
  }, [data, value, multiple]);

  const handleOpenChange = useCallback(
    (nextOpen: boolean) => {
      if (disabled) {
        return;
      }
      setOpen(nextOpen);
      onDropdownVisibleChange?.(nextOpen);
    },
    [disabled, onDropdownVisibleChange]
  );

  const handleClear = useCallback(
    (event: MouseEvent) => {
      event.preventDefault();
      event.stopPropagation();

      if (multiple) {
        // biome-ignore lint/suspicious/noExplicitAny: generic type erasure
        onChange?.([] as any);
      } else {
        // biome-ignore lint/suspicious/noExplicitAny: generic type erasure
        onChange?.(null as any);
      }
      onClear?.();
    },
    [multiple, onChange, onClear]
  );

  const handleRemoveTag = useCallback(
    (nodeKey: string) => {
      if (!(multiple && Array.isArray(value))) {
        return;
      }

      const next = value.filter((key) => key !== nodeKey);
      // biome-ignore lint/suspicious/noExplicitAny: generic type erasure
      onChange?.(next as any);
    },
    [multiple, value, onChange]
  );

  const handleNodeClick = useCallback(
    (node: TreeNodeData<TData>, event: MouseEvent) => {
      onNodeClick?.(node, event);
    },
    [onNodeClick]
  );

  const handleSelectionChange = useCallback(
    (nextValue: string[] | string | null) => {
      // biome-ignore lint/suspicious/noExplicitAny: generic type erasure
      onChange?.(nextValue as any);

      if (!multiple && typeof nextValue === "string") {
        setOpen(false);
      }
    },
    [onChange, multiple]
  );

  const getSelectValuesDisplayValue = useCallback(
    (option: SelectOption<string>) => {
      if (getDisplayValue) {
        const nodes = getNodesByKeys(data, [option.key]);
        if (nodes.length > 0) {
          return getDisplayValue(nodes[0]);
        }
      }
      return option.label;
    },
    [getDisplayValue, data]
  );

  const wrappedTagRender = useMemo(() => {
    if (!(tagRender && multiple)) {
      return;
    }

    return (option: SelectOption<string>, onRemove: () => void) => {
      const nodes = getNodesByKeys(data, [option.key]);
      if (nodes.length > 0) {
        return tagRender(nodes[0], onRemove);
      }
      return option.label;
    };
  }, [tagRender, multiple, data]);

  if (loading) {
    return <SelectLoading className={className} loadingText={loadingText} />;
  }

  return (
    <Popover modal onOpenChange={handleOpenChange} open={open}>
      <PopoverTrigger asChild>
        <SelectValues
          aria-controls="tree-select-content"
          aria-expanded={open}
          className={className}
          clearable={clearable}
          disabled={disabled}
          getDisplayValue={getSelectValuesDisplayValue}
          multiple={multiple}
          onClear={handleClear}
          onRemoveTag={handleRemoveTag}
          placeholder={placeholder}
          selectedOptions={selectedOptions}
          // biome-ignore lint/suspicious/noExplicitAny: SelectValues generic compatibility
          tagRender={wrappedTagRender as any}
        />
      </PopoverTrigger>

      <PopoverContent
        align="start"
        className={cn(
          "w-[var(--radix-popover-trigger-width)] p-0",
          contentClassName
        )}
        id="tree-select-content"
      >
        <TreeCommand<TData, TMultiple>
          data={data}
          defaultExpandAll={defaultExpandAll}
          defaultExpandedKeys={defaultExpandedKeys}
          filterTreeNode={filterTreeNode}
          isNodeSelectable={isNodeSelectable}
          multiple={multiple}
          onNodeClick={handleNodeClick}
          onSelectionChange={handleSelectionChange}
          renderNodeItem={renderNodeItem}
          searchPlaceholder={searchPlaceholder}
          selection={value}
        />
      </PopoverContent>
    </Popover>
  );
}
