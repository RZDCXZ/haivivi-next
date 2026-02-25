import {
  db,
  type Prisma,
  type Device as PrismaDevice,
  type VirtualDevice as PrismaVirtualDevice,
} from "@repo/db";

import type { VirtualDevice, VirtualDeviceChild } from "../virtual-device";
import type {
  CreateDeviceInput,
  Device,
  DeviceFilter,
  DeviceGroupField,
  DeviceGroupResult,
  DeviceInclude,
  DevicesOptions,
  ListDevicesQuery,
  UpdateDeviceInput,
} from "./types";

/**
 * 设备服务
 *
 * CRUD 与分页列表。Device 手写类型需要 toDevice() 转换。
 */

type DeviceRow = PrismaDevice & {
  virtualDevice?: PrismaVirtualDevice | null;
};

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

/** Prisma 行数据 -> 服务层 Device */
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

function buildInclude(
  include?: DeviceInclude
): Prisma.DeviceInclude | undefined {
  if (include?.virtualDevice) {
    return { virtualDevice: true };
  }
  return;
}

function buildWhereClause(filter: DeviceFilter): Prisma.DeviceWhereInput {
  const where: Prisma.DeviceWhereInput = {};

  if (filter.q) {
    const keyword = filter.q.trim();
    if (keyword) {
      where.OR = [
        { sn: { equals: keyword, mode: "insensitive" as const } },
        {
          salesOrderNo: {
            equals: keyword,
            mode: "insensitive" as const,
          },
        },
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

/**
 * 分页查询设备列表
 *
 * @param query - 分页 + 筛选条件
 * @param options - 可选，include 关联（virtualDevice）
 */
export async function listDevices(
  query: ListDevicesQuery = {},
  options: DevicesOptions = {}
): Promise<Device[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  const rows = await db.device.findMany({
    where: buildWhereClause(filter),
    include: buildInclude(options.include),
    orderBy: [{ createdAt: "desc" }, { id: "asc" }],
    skip,
    take: size,
  });

  return rows.map(toDevice);
}

/** 统计设备总数 */
export function countDevices(filter: DeviceFilter = {}): Promise<number> {
  return db.device.count({
    where: buildWhereClause(filter),
  });
}

/**
 * 按 ID 查询单个设备
 *
 * @param id - 设备主键
 * @param options - 可选，include 关联
 */
export async function getDevice(
  id: string,
  options: DevicesOptions = {}
): Promise<Device | null> {
  const row = await db.device.findUnique({
    where: { id },
    include: buildInclude(options.include),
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
        ? { virtualDevice: { connect: { id: virtualDeviceId } } }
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
        ? { virtualDevice: { connect: { id: virtualDeviceId } } }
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
  const rows = await db.device.groupBy({ by, where, _count: true });

  return rows.map((row) => {
    const item: Record<string, unknown> = { count: row._count };
    for (const field of group) {
      item[field] = row[field];
    }
    return item as DeviceGroupResult<G>;
  });
}
