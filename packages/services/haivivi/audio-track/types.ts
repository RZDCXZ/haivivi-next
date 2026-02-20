import type { Query } from "../../types";
import type { Album } from "../album/types";

/* -------------------------------------------------------------------------------------------------
 * AudioTrack 曲库
 * -----------------------------------------------------------------------------------------------*/

/** 曲库（音轨） */
export type AudioTrack = {
  id: string;
  title: string;
  artist: string;
  tags: string[];
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
};

/** AudioTrack 可包含的关联 */
export type AudioTrackInclude = {
  albums?: boolean;
};

/** 根据 include 参数推断返回类型 */
export type AudioTrackWithIncludes<
  I extends AudioTrackInclude | undefined = undefined,
> = I extends { albums: true } ? AudioTrack & { albums: Album[] } : AudioTrack;

/** 创建曲目输入 */
export type CreateAudioTrackInput = Omit<
  AudioTrack,
  "id" | "createdAt" | "updatedAt"
>;

/** 更新曲目输入 */
export type UpdateAudioTrackInput = Partial<CreateAudioTrackInput>;

/** 曲库筛选条件 */
export type AudioTrackFilter = {
  q?: string;
  tags?: string[];
  isPublished?: boolean;
};

/** 曲库可聚合字段 */
export type AudioTrackGroupField = "title" | "artist" | "isPublished" | "tags";

/** 曲库聚合结果（tags 经 UNNEST 展开后为单个 string） */
export type AudioTrackGroupResult<F extends AudioTrackGroupField> = {
  [K in F]: K extends "tags" ? string : AudioTrack[K];
} & {
  count: number;
};

/** 曲库列表查询参数 */
export type ListAudioTracksQuery<
  I extends AudioTrackInclude | undefined = undefined,
> = Query<AudioTrackFilter> & { include?: I };
