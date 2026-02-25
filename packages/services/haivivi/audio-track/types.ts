import type { Album, AudioTrack } from "@repo/db";

import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * AudioTrack 曲库 - Prisma re-exports
 * -----------------------------------------------------------------------------------------------*/

export type { AudioTrack };

/**
 * 创建曲目入参
 *
 * 不含 id、createdAt、updatedAt。
 */
export type CreateAudioTrackInput = Omit<
  AudioTrack,
  "id" | "createdAt" | "updatedAt"
>;

/**
 * 更新曲目入参
 *
 * 字段均可选。
 */
export type UpdateAudioTrackInput = Partial<CreateAudioTrackInput>;

/**
 * 列表/统计筛选条件
 *
 * 用于 listAudioTracks、countAudioTracks 的 where。
 */
export type AudioTrackFilter = {
  /** 按标题/作者模糊搜索 */
  q?: string;
  /** 按标签筛选 */
  tags?: string[];
  /** 是否上架 */
  isPublished?: boolean;
};

/* -------------------------------------------------------------------------------------------------
 * AudioTrack 曲库 - 动态 Include
 *
 * AudioTrack 在 Prisma 中无关联关系，albums 是通过 Album.audioTracks (String[])
 * 反向手动查询的"虚拟 include"。
 * -----------------------------------------------------------------------------------------------*/

/** 曲目可包含的关联（虚拟，非 Prisma relation） */
export type AudioTrackInclude = {
  albums?: boolean;
};

/** 曲目关联实体映射 */
export type AudioTrackRelations = {
  albums: Album[];
};

/** 根据 AudioTrackInclude 提取关联字段 */
type PickRelations<I extends AudioTrackInclude | undefined> =
  I extends AudioTrackInclude
    ? {
        [K in keyof AudioTrackRelations as I[K & keyof I] extends true
          ? K
          : never]: AudioTrackRelations[K];
      }
    : unknown;

/** 根据 include 推断曲目返回类型 */
export type AudioTrackReturn<
  I extends AudioTrackInclude | undefined = undefined,
> = AudioTrack & PickRelations<I>;

/** listAudioTracks / getAudioTrack 共用的 options */
export type AudioTracksOptions<
  I extends AudioTrackInclude | undefined = undefined,
> = {
  include?: I;
};

/* -------------------------------------------------------------------------------------------------
 * AudioTrack 曲库 - 聚合
 * -----------------------------------------------------------------------------------------------*/

/** 曲库可聚合字段 */
export type AudioTrackGroupField = "title" | "artist" | "isPublished" | "tags";

/** 聚合字段值类型映射（tags 经 UNNEST 展开后为单个 string） */
type AudioTrackGroupFieldType = {
  title: string;
  artist: string;
  isPublished: boolean;
  tags: string;
};

/** 曲库聚合结果 */
export type AudioTrackGroupResult<F extends AudioTrackGroupField> = {
  [K in F]: AudioTrackGroupFieldType[K];
} & {
  count: number;
};

/**
 * 列表查询参数
 *
 * 分页（Query） + AudioTrackFilter。
 */
export type ListAudioTracksQuery = Query<AudioTrackFilter>;
