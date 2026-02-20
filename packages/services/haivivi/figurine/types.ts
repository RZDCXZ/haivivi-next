import type { Query } from "../../types";
import type { Character } from "../character";

/* -------------------------------------------------------------------------------------------------
 * Figurine 小塑像
 * -----------------------------------------------------------------------------------------------*/

/**
 * 小塑像实体
 *
 * 服务层手写类型，与 DB 解耦；DB 结果需经 toFigurine 转换。查询时可通过 includeCharacter 携带关联角色数据。
 */
export type Figurine = {
  /** 主键 */
  id: string;
  /** 名称 */
  name: string;
  /** 所属角色 ID */
  characterId: string;
  /** 关联角色（仅当查询时传入 includeCharacter: true 时有值） */
  character?: Character | null;
  /** 是否内置 */
  isBuiltin: boolean;
  /** 形象资源 URL（如 Rive 动效或图片），可空 */
  figure: string | null;
  /** 封面图 URL，可空 */
  cover: string | null;
  /** 头像 URL，可空 */
  avatar: string | null;
  /** 创建时间 */
  createdAt: Date;
  /** 更新时间 */
  updatedAt: Date;
};

/**
 * 创建小塑像入参
 *
 * 不含 id、createdAt、updatedAt、character。
 */
export type CreateFigurineInput = Omit<
  Figurine,
  "id" | "createdAt" | "updatedAt" | "character"
>;

/**
 * 更新小塑像入参
 *
 * 字段均可选。
 */
export type UpdateFigurineInput = Partial<CreateFigurineInput>;

/**
 * 列表/统计筛选条件
 *
 * 用于 listFigurines、countFigurines 的 where。
 */
export type FigurineFilter = {
  /** 名称关键词，模糊匹配（不区分大小写） */
  q?: string;
  /** 是否只查内置 / 非内置 */
  isBuiltin?: boolean;
  /** 按角色 ID 筛选，支持单个或数组 */
  characterId?: string | string[];
};

/**
 * 列表查询参数
 *
 * 分页（Query） + FigurineFilter。
 */
export type ListFigurinesQuery = Query<FigurineFilter>;

/**
 * 列表/单条查询可选
 *
 * 是否关联角色（includeCharacter）。
 */
export type FigurineIncludeOptions = { includeCharacter?: boolean };

/** 小塑像可分组字段（供 countFacets 使用，与 Prisma groupBy 标量字段一致） */
export type FigurineGroupField = "characterId" | "isBuiltin";

/** 小塑像聚合结果（按 group 的字段动态生成，分组值类型与模型字段一致） */
export type FigurineGroupResult<F extends FigurineGroupField> = {
  [K in F]: string | number | boolean | Date | null;
} & {
  count: number;
};
