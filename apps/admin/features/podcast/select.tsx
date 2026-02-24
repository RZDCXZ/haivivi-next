"use client";

import { Select, type SelectProps } from "@repo/ui";
import { useMemo } from "react";

import { useAllPodcasts } from "./hook";

export type PodcastSelectProps<TMultiple extends boolean = false> = Omit<
  SelectProps<string, TMultiple>,
  "options"
> & {
  counts?: Map<string, number>;
};

export function PodcastSelect<TMultiple extends boolean = false>({
  placeholder = "请选择播客",
  counts,
  searchable = true,
  ...props
}: PodcastSelectProps<TMultiple>) {
  const { data, isLoading } = useAllPodcasts();

  const options = useMemo(() => {
    if (!data) {
      return [];
    }
    return data.map((podcast) => {
      const count = counts?.get(podcast.id);
      return {
        key: podcast.id,
        label:
          count !== undefined ? `${podcast.title} (${count})` : podcast.title,
        value: podcast.id,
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
