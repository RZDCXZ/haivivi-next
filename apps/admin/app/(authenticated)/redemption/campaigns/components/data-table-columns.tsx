"use client";

import { type ColumnDef, createColumnHelper } from "@repo/next-table";
import { DetailLink } from "@repo/ui";

import { ResourceLink } from "@/components/resource-link";
import { gtmTagLabels, typeLabels } from "@/features/campaign";
import { sitemap } from "@/sitemap";
import type { CampaignListItem } from "../types";
import { DataTableRowActions } from "./data-table-row-actions";

const columnHelper = createColumnHelper<CampaignListItem>();

export const columns = [
  columnHelper.accessor("name", {
    header: "名称",
    cell: ({ row }) => {
      const { id, name } = row.original;
      return (
        <DetailLink href={sitemap.redemption.campaign(id)}>{name}</DetailLink>
      );
    },
    enableHiding: true,
  }),
  columnHelper.accessor("type", {
    header: "类型",
    cell: ({ getValue }) => typeLabels[getValue()] ?? getValue(),
    enableHiding: true,
  }),
  columnHelper.accessor("figurineId", {
    id: "resource",
    header: "资源",
    cell: ({ row }) => {
      const figurine = row.original.figurine;
      if (!figurine) {
        return null;
      }
      return (
        <ResourceLink
          href={sitemap.digitalContent.figurine(figurine.id)}
          image={figurine.avatar}
        >
          {figurine.name}
        </ResourceLink>
      );
    },
    enableHiding: true,
  }),
  columnHelper.accessor("quantity", {
    header: "数量",
    cell: ({ row }) => {
      const quantity = row.original.quantity;
      if (quantity === null || quantity === undefined) {
        return null;
      }
      const unit = row.original.type === "MEMBERSHIP_DURATION" ? "个月" : "个";
      return `${quantity} ${unit}`;
    },
    enableHiding: true,
  }),
  columnHelper.accessor("gtmTag", {
    header: "GTM标签",
    cell: ({ getValue }) => {
      const value = getValue();
      if (!value) {
        return null;
      }
      return gtmTagLabels[value] ?? value;
    },
    enableHiding: true,
  }),
  columnHelper.display({
    id: "actions",
    header: "操作",
    meta: { width: 60 },
    cell: ({ row }) => <DataTableRowActions row={row} />,
  }),
] as ColumnDef<CampaignListItem>[];
