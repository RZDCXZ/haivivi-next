import { db, type Prisma, type User as PrismaUser } from "@repo/db";

import type { Campaign } from "../campaign";
import { toDevice as toRelatedDevice } from "../device";
import type {
  CreateDeviceGiftCardInput,
  DeviceGiftCard,
  DeviceGiftCardFilter,
  DeviceGiftCardGroupField,
  DeviceGiftCardGroupResult,
  ListDeviceGiftCardsQuery,
  UpdateDeviceGiftCardInput,
} from "./types";

/**
 * DeviceGiftCard 服务函数
 *
 * 服务层只负责数据库操作，输入验证由业务层（Actions）处理
 */

const deviceGiftCardInclude = {
  campaign: {
    include: {
      figurine: {
        select: { id: true, name: true, avatar: true },
      },
    },
  },
  user: {
    select: { id: true, name: true },
  },
  device: true,
} as const;

type DeviceGiftCardRow = Prisma.DeviceGiftCardGetPayload<{
  include: typeof deviceGiftCardInclude;
}>;

function toUser(
  row: Pick<PrismaUser, "id" | "name">
): NonNullable<DeviceGiftCard["user"]> {
  return {
    id: row.id,
    name: row.name,
  };
}

/** Prisma 行数据 -> 服务层 DeviceGiftCard */
export function toDeviceGiftCard(row: DeviceGiftCardRow): DeviceGiftCard {
  const device = row.device ? toRelatedDevice(row.device) : undefined;

  return {
    id: row.id,
    code: row.code,
    mfrWeek: row.mfrWeek,
    expireAt: row.expireAt,
    remark: row.remark,
    mfr: row.mfr,
    seller: row.seller,
    useAt: row.useAt,
    ...(device ? { device } : {}),
    campaign: row.campaign as Campaign,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    ...(row.user ? { user: toUser(row.user) } : {}),
  };
}

/** DeviceGiftCardFilter -> Prisma where */
function buildWhereClause(
  filter: DeviceGiftCardFilter
): Prisma.DeviceGiftCardWhereInput {
  const where: Prisma.DeviceGiftCardWhereInput = {};

  if (filter.q) {
    const keyword = filter.q.trim();
    if (keyword) {
      where.OR = [
        { code: { equals: keyword, mode: "insensitive" as const } },
        { mfrWeek: keyword },
      ];
    }
  }

  if (filter.code) {
    where.code = filter.code;
  }

  if (filter.mfrWeek) {
    where.mfrWeek = filter.mfrWeek;
  }

  if (filter.remark) {
    where.remark = { contains: filter.remark, mode: "insensitive" as const };
  }

  if (filter.sn) {
    where.device = {
      is: {
        sn: filter.sn,
      },
    };
  }

  if (filter.campaignId?.length) {
    where.campaignId = { in: filter.campaignId };
  }

  if (filter.mfr?.length) {
    where.mfr = { in: filter.mfr };
  }

  if (filter.seller?.length) {
    where.seller = { in: filter.seller };
  }

  if (filter.expireAt?.length === 2) {
    where.expireAt = { gte: filter.expireAt[0], lte: filter.expireAt[1] };
  }

  if (filter.createdAt?.length === 2) {
    where.createdAt = { gte: filter.createdAt[0], lte: filter.createdAt[1] };
  }

  return where;
}

/** 获取设备礼品卡列表 */
export async function listDeviceGiftCards(
  query: ListDeviceGiftCardsQuery = {}
): Promise<DeviceGiftCard[]> {
  const { page = 0, size = 10, ...filter } = query;
  const skip = page * size;

  const rows = await db.deviceGiftCard.findMany({
    where: buildWhereClause(filter),
    include: deviceGiftCardInclude,
    orderBy: [{ createdAt: "desc" }, { id: "asc" }],
    skip,
    take: size,
  });

  return rows.map(toDeviceGiftCard);
}

/** 获取设备礼品卡列表总数 */
export async function countDeviceGiftCards(
  filter: DeviceGiftCardFilter = {}
): Promise<number> {
  return await db.deviceGiftCard.count({
    where: buildWhereClause(filter),
  });
}

/** 获取单个设备礼品卡 */
export async function getDeviceGiftCard(
  id: string
): Promise<DeviceGiftCard | null> {
  const row = await db.deviceGiftCard.findUnique({
    where: { id },
    include: deviceGiftCardInclude,
  });

  return row ? toDeviceGiftCard(row) : null;
}

/** 创建设备礼品卡 */
export async function createDeviceGiftCard(
  data: CreateDeviceGiftCardInput
): Promise<DeviceGiftCard> {
  const { campaignId, userId, deviceId, ...rest } = data;

  const row = await db.deviceGiftCard.create({
    data: {
      ...rest,
      campaign: {
        connect: { id: campaignId },
      },
      ...(userId
        ? {
            user: {
              connect: { id: userId },
            },
          }
        : {}),
      ...(deviceId
        ? {
            device: {
              connect: { id: deviceId },
            },
          }
        : {}),
    },
    include: deviceGiftCardInclude,
  });

  return toDeviceGiftCard(row);
}

/** 更新设备礼品卡 */
export async function updateDeviceGiftCard(
  id: string,
  data: UpdateDeviceGiftCardInput
): Promise<DeviceGiftCard> {
  const { campaignId, userId, deviceId, ...rest } = data;

  const row = await db.deviceGiftCard.update({
    where: { id },
    data: {
      ...rest,
      ...(campaignId
        ? {
            campaign: {
              connect: { id: campaignId },
            },
          }
        : {}),
      ...(userId
        ? {
            user: {
              connect: { id: userId },
            },
          }
        : {}),
      ...(deviceId
        ? {
            device: {
              connect: { id: deviceId },
            },
          }
        : {}),
    },
    include: deviceGiftCardInclude,
  });

  return toDeviceGiftCard(row);
}

/** 删除设备礼品卡 */
export async function deleteDeviceGiftCard(
  id: string
): Promise<DeviceGiftCard> {
  const row = await db.deviceGiftCard.delete({
    where: { id },
    include: deviceGiftCardInclude,
  });

  return toDeviceGiftCard(row);
}

/** 设备礼品卡聚合查询（供 countFacets 使用） */
export async function groupDeviceGiftCards<G extends DeviceGiftCardGroupField>(
  group: [G, ...G[]],
  filter: DeviceGiftCardFilter = {}
): Promise<DeviceGiftCardGroupResult<G>[]> {
  const by = group as DeviceGiftCardGroupField[];
  const where = buildWhereClause(filter);

  const rows = await db.deviceGiftCard.groupBy({
    by,
    where,
    _count: true,
  });

  return rows.map((row) => {
    const item: Record<string, unknown> = { count: row._count };
    for (const field of group) {
      item[field] = row[field];
    }
    return item as DeviceGiftCardGroupResult<G>;
  });
}
