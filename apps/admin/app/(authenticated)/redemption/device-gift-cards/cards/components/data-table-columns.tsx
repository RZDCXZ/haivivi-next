"use client";

import { ymd } from "@repo/lib/lang";
import { type ColumnDef, createColumnHelper } from "@repo/next-table";
import type { DeviceGiftCard } from "@repo/services/haivivi";
import { DetailLink } from "@repo/ui";

import { formatDateTime } from "@/lib/format-date-time";
import { sitemap } from "@/sitemap";
import { DataTableRowActions } from "./data-table-row-actions";

const columnHelper = createColumnHelper<DeviceGiftCard>();

export const columns = [
  columnHelper.accessor("code", {
    header: "code",
    enableHiding: true,
  }),
  columnHelper.accessor((row) => row.campaign.id, {
    id: "campaignId",
    header: "促销",
    cell: ({ row }) => {
      const campaign = row.original.campaign;
      return (
        <DetailLink href={sitemap.redemption.campaign(campaign.id)}>
          {campaign.name}
        </DetailLink>
      );
    },
    enableHiding: true,
  }),
  columnHelper.accessor("mfrWeek", {
    header: "生产批次",
    enableHiding: true,
  }),
  columnHelper.accessor("expireAt", {
    header: "兑换截止日期",
    cell: ({ getValue }) => formatDateTime(getValue(), ymd),
    enableHiding: true,
  }),
  columnHelper.accessor("remark", {
    header: "备注",
    enableHiding: true,
  }),
  columnHelper.accessor("seller", {
    header: "销售渠道",
    enableHiding: true,
  }),
  columnHelper.accessor("mfr", {
    header: "制造商",
    enableHiding: true,
  }),
  columnHelper.accessor("user", {
    header: "兑换用户",
    cell: ({ getValue }) => {
      const user = getValue();
      if (!user) {
        return null;
      }

      return <DetailLink href={sitemap.user(user.id)}>{user.id}</DetailLink>;
    },
    enableHiding: true,
  }),
  columnHelper.accessor((row) => row.device?.sn, {
    id: "sn",
    header: "兑换设备SN",
    cell: ({ getValue, row }) => {
      const sn = getValue();
      if (!sn) {
        return null;
      }

      const deviceId = row.original.device?.id;
      if (!deviceId) {
        return null;
      }

      return (
        <DetailLink href={sitemap.devices.device(deviceId)}>{sn}</DetailLink>
      );
    },
    enableHiding: true,
  }),
  columnHelper.accessor("useAt", {
    header: "兑换时间",
    cell: ({ getValue }) => formatDateTime(getValue()),
    enableHiding: true,
  }),
  columnHelper.accessor("createdAt", {
    header: "创建时间",
    cell: ({ getValue }) => formatDateTime(getValue()),
    enableHiding: true,
  }),
  columnHelper.display({
    id: "actions",
    header: "操作",
    meta: { width: 60 },
    cell: ({ row }) => <DataTableRowActions row={row} />,
  }),
] as ColumnDef<DeviceGiftCard>[];
