"use client";

import { Select, type SelectProps } from "@repo/ui";
import { useMemo } from "react";

import { useAllAlbums } from "./hook";

export type AlbumSelectProps<TMultiple extends boolean = false> = Omit<
  SelectProps<string, TMultiple>,
  "options"
> & {
  counts?: Map<string, number>;
};

export function AlbumSelect<TMultiple extends boolean = false>({
  placeholder = "请选择专辑",
  counts,
  searchable = true,
  ...props
}: AlbumSelectProps<TMultiple>) {
  const { data, isLoading } = useAllAlbums();

  const options = useMemo(() => {
    if (!data) {
      return [];
    }
    return data.map((album) => {
      const count = counts?.get(album.id);
      return {
        key: album.id,
        label: count !== undefined ? `${album.title} (${count})` : album.title,
        value: album.id,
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
