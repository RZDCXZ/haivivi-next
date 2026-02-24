import type {
  Prisma,
  Device as PrismaDevice,
  VirtualDevice as PrismaVirtualDevice,
} from "@repo/db";
import { db } from "@repo/db";

import type { VirtualDevice, VirtualDeviceChild } from "../virtual-device";
import type {
  CreateDeviceInput,
  Device,
  DeviceFilter,
  DeviceGroupField,
  DeviceGroupResult,
  ListDevicesQuery,
  UpdateDeviceInput,
} from "./types";

/**
 * Device 服务函数
 *
 * 服务层只负责数据库操作，输入验证由业务层（Actions）处理
 */

type DeviceRow = PrismaDevice & { virtualDevice?: PrismaVirtualDevice | null };

function toVirtualDeviceChild(
  value: Prisma.JsonValue | null | undefined
): VirtualDeviceChild | undefined {
  if (!value) {
    return;
  }

  return value as unknown as VirtualDeviceChild;
}

function toVirtualDevice(row: PrismaVirtualDevice): VirtualDevice {
  const child = toVirtualDeviceChild(row.child);

  return {
    id: row.id,
    name: row.name,
    child,
    avatar: row.avatar,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

/** Prisma 行数据 -> 服务层 Device（将 schema 可空字段转换为可选字段） */
export function toDevice(row: DeviceRow): Device {
  return {
    id: row.id,
    sn: row.sn,
    sku: row.sku,
    model: row.model,
    eid: row.eid,
    mfr: row.mfr,
    seller: row.seller,
    mfrWeek: row.mfrWeek,
    guaranteeDays: row.guaranteeDays,
    saleState: row.saleState,
    stockState: row.stockState,
    salesOrderNo: row.salesOrderNo,
    state: row.state,
    imei: row.imei,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    activateIp: row.activateIp,
    activateCity: row.activateCity,
    activeAt: row.activeAt,
    lastSeenAt: row.lastSeenAt,
    destroyAt: row.destroyAt,
    abnormalState: row.abnormalState || undefined,
    ...(row.virtualDevice
      ? { virtualDevice: toVirtualDevice(row.virtualDevice) }
      : {}),
  };
}

/** DeviceFilter -> Prisma where */
function buildWhereClause(filter: DeviceFilter): Prisma.DeviceWhereInput {
  const where: Prisma.DeviceWhereInput = {};

  if (filter.q) {
    const keyword = filter.q.trim();
    if (keyword) {
      where.OR = [
        { sn: { equals: keyword, mode: "insensitive" as const } },
        { salesOrderNo: { equals: keyword, mode: "insensitive" as const } },
      ];
    }
  }

  if (filter.sku) {
    where.sku = filter.sku;
  }

  if (filter.state?.length) {
    where.state = { in: filter.state };
  }

  if (filter.sn) {
    where.sn = filter.sn;
  }

  if (filter.mfr?.length) {
    where.mfr = { in: filter.mfr };
  }

  if (filter.seller?.length) {
    where.seller = { in: filter.seller };
  }

  if (filter.activateCity?.length) {
    where.activateCity = { in: filter.activateCity };
  }

  if (filter.activeAt?.length === 2) {
    where.activeAt = { gte: filter.activeAt[0], lte: filter.activeAt[1] };
  }

  if (filter.salesOrderNo) {
    where.salesOrderNo = filter.salesOrderNo;
  }

  if (filter.stockState?.length) {
    where.stockState = { in: filter.stockState };
  }

  if (filter.imei) {
    where.imei = filter.imei;
  }

  if (filter.saleState?.length) {
    where.saleState = { in: filter.saleState };
  }

  return where;
}

/** 获取设备列表 */
export async function listDevices(
  query: ListDevicesQuery = {}
): Promise<Device[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  const rows = await db.device.findMany({
    where: buildWhereClause(filter),
    include: { virtualDevice: true },
    orderBy: [{ createdAt: "desc" }, { id: "asc" }],
    skip,
    take: size,
  });

  return rows.map(toDevice);
}

/** 获取设备列表总数 */
export async function countDevices(filter: DeviceFilter = {}): Promise<number> {
  return await db.device.count({
    where: buildWhereClause(filter),
  });
}

/** 获取单个设备 */
export async function getDevice(id: string): Promise<Device | null> {
  const row = await db.device.findUnique({
    where: { id },
    include: { virtualDevice: true },
  });

  return row ? toDevice(row) : null;
}

/** 创建设备 */
export async function createDevice(data: CreateDeviceInput): Promise<Device> {
  const { virtualDeviceId, ...rest } = data;

  const row = await db.device.create({
    data: {
      ...rest,
      ...(virtualDeviceId
        ? {
            virtualDevice: {
              connect: { id: virtualDeviceId },
            },
          }
        : {}),
    },
    include: { virtualDevice: true },
  });

  return toDevice(row);
}

/** 更新设备 */
export async function updateDevice(
  id: string,
  data: UpdateDeviceInput
): Promise<Device> {
  const { virtualDeviceId, ...rest } = data;

  const row = await db.device.update({
    where: { id },
    data: {
      ...rest,
      ...(virtualDeviceId
        ? {
            virtualDevice: {
              connect: { id: virtualDeviceId },
            },
          }
        : {}),
    },
    include: { virtualDevice: true },
  });

  return toDevice(row);
}

/** 删除设备 */
export async function deleteDevice(id: string): Promise<Device> {
  const row = await db.device.delete({
    where: { id },
    include: { virtualDevice: true },
  });

  return toDevice(row);
}

/** 设备聚合查询（供 countFacets 使用） */
export async function groupDevices<G extends DeviceGroupField>(
  group: [G, ...G[]],
  filter: DeviceFilter = {}
): Promise<DeviceGroupResult<G>[]> {
  const by = group as DeviceGroupField[];
  const where = buildWhereClause(filter);
  const rows = await db.device.groupBy({
    by,
    where,
    _count: true,
  });

  return rows.map((row) => {
    const item: Record<string, unknown> = { count: row._count };
    for (const field of group) {
      item[field] = row[field];
    }
    return item as DeviceGroupResult<G>;
  });
}
