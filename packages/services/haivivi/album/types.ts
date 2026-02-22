import type { Query } from "../../types";
import type { Character } from "../character/types";

/* -------------------------------------------------------------------------------------------------
 * Album 专辑
 * -----------------------------------------------------------------------------------------------*/

/** 专辑（与 schema Album 一致） */
export type Album = {
  id: string;
  /** 专辑标题 */
  title: string;
  /** 专辑描述，可选 */
  description: string | null;
  /** 封面图 URL */
  cover: string;
  /** 适合年龄，如 "3-6岁"，可选 */
  suitableAge: string | null;
  /** 关联曲目（AudioTrack）ID 列表 */
  audioTracks: string[];
  /** 是否上架 */
  isPublished: boolean;
  /** 关联角色（Character）ID 列表 */
  characters: string[];
  /** 创建时间 */
  createdAt: Date;
  /** 更新时间 */
  updatedAt: Date;
};

/** Album 可包含的关联 */
export type AlbumInclude = {
  characters?: boolean;
};

/** 根据 include 参数推断返回类型 */
export type AlbumWithIncludes<I extends AlbumInclude | undefined = undefined> =
  I extends { characters: true }
    ? Omit<Album, "characters"> & { characters: Character[] }
    : Album;

/** 专辑筛选条件 */
export type AlbumFilter = {
  q?: string; // 按标题模糊搜索
  isPublished?: boolean; // 是否上架
  characters?: string | string[]; // 关联角色（Character）ID
};

/** 专辑可聚合字段 */
export type AlbumGroupField = "isPublished" | "characters";

/** 专辑聚合结果（characters 经 JOIN 展开后为单个 character ID，而非原始 AlbumCharacter[]） */
export type AlbumGroupResult<F extends AlbumGroupField> = {
  [K in F]: K extends "characters" ? string : Album[K];
} & {
  count: number;
};

/** 专辑列表查询参数 */
export type ListAlbumsQuery<I extends AlbumInclude | undefined = undefined> =
  Query<AlbumFilter> & { include?: I };
