import type { Album, Character } from "@repo/db";

import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * Album 专辑 - Prisma re-exports
 * -----------------------------------------------------------------------------------------------*/

export type { Album };

/**
 * 创建专辑入参
 *
 * 不含 id、createdAt、updatedAt。
 */
export type CreateAlbumInput = Omit<Album, "id" | "createdAt" | "updatedAt">;

/**
 * 更新专辑入参
 *
 * 字段均可选。
 */
export type UpdateAlbumInput = Partial<CreateAlbumInput>;

/**
 * 列表/统计筛选条件
 *
 * 用于 listAlbums、countAlbums 的 where。
 */
export type AlbumFilter = {
  /** 按标题模糊搜索 */
  q?: string;
  /** 是否上架 */
  isPublished?: boolean;
  /** 关联角色 ID（支持单个或数组） */
  characters?: string | string[];
};

/* -------------------------------------------------------------------------------------------------
 * Album 专辑 - 动态 Include
 * -----------------------------------------------------------------------------------------------*/

/** 专辑可包含的关联 */
export type AlbumInclude = {
  characters?: boolean;
};

/** 专辑关联实体映射 */
export type AlbumRelations = {
  characters: Character[];
};

/** 根据 AlbumInclude 提取关联字段 */
type PickRelations<I extends AlbumInclude | undefined> = I extends AlbumInclude
  ? {
      [K in keyof AlbumRelations as I[K & keyof I] extends true
        ? K
        : never]: AlbumRelations[K];
    }
  : unknown;

/** 根据 include 推断专辑返回类型 */
export type AlbumReturn<I extends AlbumInclude | undefined = undefined> =
  Album & PickRelations<I>;

/** listAlbums / getAlbum 共用的 options */
export type AlbumsOptions<I extends AlbumInclude | undefined = undefined> = {
  include?: I;
};

/* -------------------------------------------------------------------------------------------------
 * Album 专辑 - 聚合
 * -----------------------------------------------------------------------------------------------*/

/** 专辑可聚合字段 */
export type AlbumGroupField = "isPublished" | "characters";

/** 聚合字段值类型映射（characters 经 JOIN 展开后为单个 character ID） */
type AlbumGroupFieldType = {
  isPublished: boolean;
  characters: string;
};

/** 专辑聚合结果 */
export type AlbumGroupResult<F extends AlbumGroupField> = {
  [K in F]: AlbumGroupFieldType[K];
} & {
  count: number;
};

/**
 * 列表查询参数
 *
 * 分页（Query） + AlbumFilter。
 */
export type ListAlbumsQuery = Query<AlbumFilter>;
