"use client";

import type { Figurine } from "@repo/services/haivivi";
import { DataTableRowActions } from "@repo/ui";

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
          href: `${sitemap.digitalContent.figurine(id)}/edit`,
        },
        { type: "button", label: "删除", variant: "destructive" },
      ]}
    />
  );
}
