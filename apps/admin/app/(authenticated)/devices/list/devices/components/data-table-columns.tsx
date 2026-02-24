"use client";

import { type ColumnDef, createColumnHelper } from "@repo/next-table";
import type { Device } from "@repo/services/haivivi";
import { DetailLink } from "@repo/ui";

import { ResourceLink } from "@/components/resource-link";
import { cityFullNameMap } from "@/features/city/district.data";
import {
  abnormalStateLabels,
  DeviceStateDot,
  saleStateLabels,
  stockStateLabels,
} from "@/features/device";
import { formatDateTime } from "@/lib/format-date-time";
import { DataTableRowActions } from "./data-table-row-actions";

const columnHelper = createColumnHelper<Device>();

export const columns = [
  columnHelper.accessor("sn", {
    header: "SN",
    cell: ({ row }) => {
      const { id, sn } = row.original;
      return <DetailLink href={`/device/${id}`}>{sn}</DetailLink>;
    },
    enableHiding: true,
  }),
  columnHelper.accessor("sku", {
    header: "SKU",
    enableHiding: true,
  }),
  columnHelper.accessor("model", {
    header: "设备型号",
    enableHiding: true,
  }),
  columnHelper.accessor("eid", {
    header: "EID",
    enableHiding: true,
  }),
  columnHelper.accessor("mfr", {
    header: "制造商",
    enableHiding: true,
  }),
  columnHelper.accessor("seller", {
    header: "销售渠道",
    enableHiding: true,
  }),
  columnHelper.accessor("mfrWeek", {
    header: "生产批次",
    enableHiding: true,
  }),
  columnHelper.accessor("guaranteeDays", {
    header: "保修天数",
    cell: ({ getValue }) => `${getValue()} 天`,
    enableHiding: true,
  }),
  columnHelper.accessor("saleState", {
    header: "销售状态",
    cell: ({ getValue }) => saleStateLabels[getValue()] ?? getValue(),
    enableHiding: true,
  }),
  columnHelper.accessor("stockState", {
    header: "库存状态",
    cell: ({ getValue }) => stockStateLabels[getValue()] ?? getValue(),
    enableHiding: true,
  }),
  columnHelper.accessor("salesOrderNo", {
    header: "订单号",
    enableHiding: true,
  }),
  columnHelper.accessor("activateIp", {
    header: "激活IP",
    enableHiding: true,
  }),
  columnHelper.accessor("activateCity", {
    header: "激活城市",
    cell: ({ getValue }) => {
      const value = getValue();
      if (!value) {
        return;
      }
      return cityFullNameMap.get(value);
    },
    enableHiding: true,
  }),
  columnHelper.accessor("activeAt", {
    header: "激活时间",
    cell: ({ getValue }) => formatDateTime(getValue()),
    enableHiding: true,
  }),
  columnHelper.accessor("state", {
    header: "状态",
    cell: ({ getValue }) => <DeviceStateDot state={getValue()} />,
    enableHiding: true,
  }),
  columnHelper.accessor("lastSeenAt", {
    header: "上次连接时间",
    cell: ({ getValue }) => formatDateTime(getValue()),
    enableHiding: true,
  }),
  columnHelper.accessor("destroyAt", {
    header: "销毁时间",
    cell: ({ getValue }) => formatDateTime(getValue()),
    enableHiding: true,
  }),
  columnHelper.accessor("abnormalState", {
    header: "异常状态",
    cell: ({ getValue }) => {
      const value = getValue();
      if (!value) {
        return null;
      }
      return abnormalStateLabels[value] ?? value;
    },
    enableHiding: true,
  }),
  columnHelper.accessor("imei", {
    header: "IMEI",
    enableHiding: true,
  }),
  columnHelper.accessor("virtualDevice", {
    id: "virtualDevice",
    header: "记忆体",
    cell: ({ getValue }) => {
      const virtualDevice = getValue();
      if (!virtualDevice) {
        return null;
      }

      const name = `${virtualDevice.child?.name}的${virtualDevice.name}`;
      return (
        <ResourceLink
          href={`/memory/${virtualDevice.id}`}
          image={virtualDevice.avatar}
        >
          {name}
        </ResourceLink>
      );
    },
    enableHiding: true,
  }),
  columnHelper.display({
    id: "actions",
    header: "操作",
    meta: { width: 60 },
    cell: ({ row }) => <DataTableRowActions row={row} />,
  }),
] as ColumnDef<Device>[];
