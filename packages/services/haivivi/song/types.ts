import type { Query } from "../../types";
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

/** 曲库列表查询参数 */
export type ListSongsQuery = Query<SongFilter>;
