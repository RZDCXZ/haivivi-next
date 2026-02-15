/**
 * ShelfStatus 常量 — 与 Prisma enum ShelfStatus 值对齐。
 * 独立定义以避免在客户端组件中引入 @repo/db（含 pg 等 Node 模块）。
 */
export const ShelfStatus = {
  /** 已上架 */
  LIST: "put",
  /** 已下架 */
  UNLIST: "remove",
} as const;

export type ShelfStatus = (typeof ShelfStatus)[keyof typeof ShelfStatus];

export const SHELF_STATUS_LABELS = {
  [ShelfStatus.LIST]: "已上架",
  [ShelfStatus.UNLIST]: "已下架",
} as const;

export const SHELF_STATUS_OPTIONS = [
  {
    key: ShelfStatus.LIST,
    label: SHELF_STATUS_LABELS[ShelfStatus.LIST],
    value: ShelfStatus.LIST,
  },
  {
    key: ShelfStatus.UNLIST,
    label: SHELF_STATUS_LABELS[ShelfStatus.UNLIST],
    value: ShelfStatus.UNLIST,
  },
];
