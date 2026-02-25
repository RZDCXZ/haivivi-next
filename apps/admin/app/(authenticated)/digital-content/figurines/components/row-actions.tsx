"use client";

import { DataTableRowActions } from "@repo/next-table";

import { sitemap } from "@/sitemap";
import type { FigurineListItem } from "../types";

type RowActionsProps = {
  figurine: FigurineListItem;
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
