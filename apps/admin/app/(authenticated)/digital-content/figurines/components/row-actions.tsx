"use client";

import { DataTableRowActions } from "@repo/next-table";
import type { Figurine } from "@repo/services/haivivi";

import { sitemap } from "@/sitemap";

type RowActionsProps = {
  figurine: Figurine;
};

export function RowActions({ figurine }: RowActionsProps) {
  const { id } = figurine;
  return (
    <DataTableRowActions
      actions={[
        {
          type: "link",
          label: "编辑",
          href: sitemap.digitalContent.figurineEdit(id),
        },
        { type: "button", label: "删除", variant: "destructive" },
      ]}
    />
  );
}
