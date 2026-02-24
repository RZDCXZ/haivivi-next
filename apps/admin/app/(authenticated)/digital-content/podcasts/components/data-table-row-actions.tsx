"use client";

import { DataTableRowActions } from "@repo/next-table";
import { confirm } from "@repo/ui";
import type { Row } from "@tanstack/react-table";
import { toast } from "sonner";

import { deletePodcastAction, getPodcastCharactersAction } from "../actions";
import type { PodcastRow } from "./data-table-columns";

type PodcastRowActionsProps = {
  row: Row<PodcastRow>;
};

export function PodcastRowActions({ row }: PodcastRowActionsProps) {
  const podcast = row.original;

  const handleDelete = async () => {
    const result = await getPodcastCharactersAction(podcast.id);
    const characters = result.success ? result.data : [];

    let description = `确定要删除播客「${podcast.title}」吗？此操作无法撤销。`;
    if (characters.length > 0) {
      description = `播客「${podcast.title}」当前与 ${characters.length} 个角色关联，删除后将一并解除关联，此操作无法撤销。`;
    }

    const confirmed = await confirm({
      title: "确认删除",
      description,
      confirmText: "删除",
      cancelText: "取消",
      variant: "destructive",
    });

    if (confirmed) {
      const deleteResult = await deletePodcastAction(podcast.id);
      if (deleteResult.success) {
        toast.success("删除成功");
      } else {
        toast.error(deleteResult.error.message);
      }
    }
  };

  return (
    <DataTableRowActions
      actions={[
        { type: "button", label: "编辑" },
        {
          type: "button",
          label: "删除",
          variant: "destructive",
          onClick: handleDelete,
        },
      ]}
    />
  );
}
