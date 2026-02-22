"use client";

import type { Device, DeviceState } from "@repo/services/haivivi";
import {
  Badge,
  type ColumnDef,
  cn,
  createColumnHelper,
  DetailLink,
} from "@repo/ui";

import { ResourceLink } from "@/components/resource-link";
import { cityFullNameMap } from "@/features/city/district.data";
import {
  abnormalStateLabels,
  saleStateLabels,
  stateLabels,
  stockStateLabels,
} from "@/features/device";
import { formatDateTime } from "@/lib/format-date-time";
import { DataTableRowActions } from "./data-table-row-actions";

const columnHelper = createColumnHelper<Device>();

const stateBadgeClassName: Record<DeviceState, string> = {
  SHUTTING_DOWN: "border-transparent bg-gray-500 text-white",
  SLEEPING: "border-transparent bg-slate-500/60 text-white",
  RESETTING: "border-transparent bg-purple-500 text-white",
  READY: "border-transparent bg-green-500 text-white",
  RECORDING: "border-transparent bg-rose-500 text-white",
  WATTING_RESPONSE: "border-transparent bg-amber-500 text-white",
  PLAYING_AUDIO: "border-transparent bg-sky-500 text-white",
  IN_CALL: "border-transparent bg-lime-500 text-white",
};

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
    cell: ({ getValue }) => {
      const value = getValue();
      return (
        <Badge
          className={cn(
            "h-[22px] w-14 rounded-md px-2.5 py-0.5 font-semibold",
            stateBadgeClassName[value]
          )}
        >
          {stateLabels[value] ?? value}
        </Badge>
      );
    },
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
