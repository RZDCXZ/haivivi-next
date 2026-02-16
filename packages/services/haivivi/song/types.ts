import type { Query } from "../../types";
import type { Album } from "../album/types";
import type { ShelfStatus } from "../common";

/* -------------------------------------------------------------------------------------------------
 * Song 曲库
 * -----------------------------------------------------------------------------------------------*/

/** 曲库 */
export type Song = {
  id: string;
  title: string; // 标题
  tags: string[]; // 标签
  author: string; // 作者
  status: ShelfStatus; // 上架状态
  createdAt: Date; // 创建时间
  updatedAt: Date; // 更新时间
};

/** Song 可包含的关联 */
export type SongInclude = {
  albums?: boolean;
};

/** 根据 include 参数推断 Song 返回类型 */
export type SongWithIncludes<I extends SongInclude | undefined = undefined> =
  I extends { albums: true } ? Song & { albums: Album[] } : Song;

/** 创建曲目输入 */
export type CreateSongInput = Omit<Song, "id" | "createdAt" | "updatedAt">;

/** 更新曲目输入 */
export type UpdateSongInput = Partial<CreateSongInput>;

/** 曲库筛选条件 */
export type SongFilter = {
  q?: string; // 搜索标题+作者
  tags?: string[]; // 按标签筛选
  status?: ShelfStatus; // 按状态筛选
};

/** 曲库可聚合字段 */
export type SongGroupField = "title" | "author" | "status" | "tags";

/** 曲库聚合结果（tags 经 UNNEST 展开后为单个 string，而非原始 string[]） */
export type SongGroupResult<F extends SongGroupField> = {
  [K in F]: K extends "tags" ? string : Song[K];
} & {
  count: number;
};

/** 曲库列表查询参数 */
export type ListSongsQuery<I extends SongInclude | undefined = undefined> =
  Query<SongFilter> & { include?: I };
