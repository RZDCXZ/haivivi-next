"use client";

import { Select, type SelectProps } from "@repo/ui";
import { useMemo } from "react";

import { useAllChatTopics } from "./hook";

export type ChatTopicSelectProps<TMultiple extends boolean = false> = Omit<
  SelectProps<string, TMultiple>,
  "options"
> & {
  counts?: Map<string, number>;
};

export function ChatTopicSelect<TMultiple extends boolean = false>({
  placeholder = "请选择聊天主题",
  counts,
  searchable = true,
  ...props
}: ChatTopicSelectProps<TMultiple>) {
  const { data, isLoading } = useAllChatTopics();

  const options = useMemo(() => {
    if (!data) {
      return [];
    }
    return data.map((topic) => {
      const count = counts?.get(topic.id);
      return {
        key: topic.id,
        label: count !== undefined ? `${topic.name} (${count})` : topic.name,
        value: topic.id,
      };
    });
  }, [data, counts]);

  return (
    <Select
      loading={isLoading}
      options={options}
      placeholder={placeholder}
      searchable={searchable}
      {...props}
    />
  );
}
