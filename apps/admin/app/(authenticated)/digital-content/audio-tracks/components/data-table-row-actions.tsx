"use client";

import { DataTableRowActions } from "@repo/next-table";
import { confirm } from "@repo/ui";
import type { Row } from "@tanstack/react-table";
import { toast } from "sonner";

import { deleteAudioTrackAction } from "../actions";
import type { AudioTrackRow } from "./data-table-columns";

type DataTableRowActionsProps = {
  row: Row<AudioTrackRow>;
};

export function AudioTrackRowActions({ row }: DataTableRowActionsProps) {
  const track = row.original;

  return (
    <DataTableRowActions
      actions={[
        { type: "button", label: "编辑" },
        {
          type: "button",
          label: "删除",
          variant: "destructive",
          onClick: async () => {
            const confirmed = await confirm({
              title: "确认删除",
              description: "确定要删除此曲目吗？此操作无法撤销。",
              confirmText: "删除",
              cancelText: "取消",
              variant: "destructive",
            });

            if (confirmed) {
              const result = await deleteAudioTrackAction(track.id);
              if (result.success) {
                toast.success("删除成功");
              } else {
                toast.error(result.error.message);
              }
            }
          },
        },
      ]}
    />
  );
}
