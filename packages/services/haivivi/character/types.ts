import type { Character, CharacterTrigger } from "@repo/db";
import { CharacterGender, CharacterType } from "@repo/db";

import type { Query } from "../../types";
import type { Album } from "../album/types";
import type { ChatTopic } from "../chat-topic/types";
import type { Figurine } from "../figurine/types";
import type { Podcast } from "../podcast/types";
import type { Tag } from "../tag/types";
import type { Voice } from "../voice/types";

/* -------------------------------------------------------------------------------------------------
 * Character 角色 - Prisma re-exports
 * -----------------------------------------------------------------------------------------------*/

export type { Character, CharacterTrigger };
export { CharacterGender, CharacterType };

/**
 * 创建角色入参
 *
 * 不含 id、createdAt、updatedAt。
 */
export type CreateCharacterInput = Omit<
  Character,
  "id" | "createdAt" | "updatedAt"
>;

/**
 * 更新角色入参
 *
 * 字段均可选。
 */
export type UpdateCharacterInput = Partial<CreateCharacterInput>;

/**
 * 列表/统计筛选条件
 *
 * 用于 listCharacters、countCharacters 的 where。
 */
export type CharacterFilter = {
  /** 名称/标签关键词，模糊匹配（不区分大小写） */
  q?: string;
  /** 角色类型（支持多选） */
  type?: CharacterType | CharacterType[];
  /** 是否上架 */
  isPublished?: boolean;
  /** 是否内置 */
  isBuiltin?: boolean;
  /** 按聊天主题 ID 筛选（多选） */
  chatTopicIds?: string[];
  /** 按专辑 ID 筛选（多选） */
  albumIds?: string[];
  /** 按播客 ID 筛选（多选） */
  podcastIds?: string[];
};

/* -------------------------------------------------------------------------------------------------
 * Character 角色 - 动态 Include / Count
 * -----------------------------------------------------------------------------------------------*/

/** 角色可包含的关联 */
export type CharacterInclude = {
  tags?: boolean;
  voices?: boolean;
  figurines?: boolean;
  chatTopics?: boolean;
  albums?: boolean;
  podcasts?: boolean;
  productSeries?: boolean;
  triggers?: boolean;
};

/** 角色可计数的关联 */
export type CharacterCount = {
  figurines?: boolean;
  chatTopics?: boolean;
  albums?: boolean;
  podcasts?: boolean;
  productSeries?: boolean;
  triggers?: boolean;
};

/** 角色关联实体映射 */
export type CharacterRelations = {
  tags: Tag[];
  voices: Voice[];
  figurines: Figurine[];
  chatTopics: ChatTopic[];
  albums: Album[];
  podcasts: Podcast[];
  productSeries: string[];
  triggers: CharacterTrigger[];
};

/** 根据 CharacterInclude 提取关联字段 */
type PickRelations<I extends CharacterInclude | undefined> =
  I extends CharacterInclude
    ? {
        [K in keyof CharacterRelations as I[K & keyof I] extends true
          ? K
          : never]: CharacterRelations[K];
      }
    : unknown;

/** 根据 CharacterCount 提取计数字段 */
type PickCounts<C extends CharacterCount | undefined> = C extends CharacterCount
  ? {
      _count: {
        [K in keyof C as C[K] extends true ? K : never]: number;
      };
    }
  : unknown;

/** 根据 include 和 count 推断角色返回类型 */
export type CharacterReturn<
  I extends CharacterInclude | undefined = undefined,
  C extends CharacterCount | undefined = undefined,
> = Character & PickRelations<I> & PickCounts<C>;

/** listCharacters / getCharacter 共用的 options */
export type CharactersOptions<
  I extends CharacterInclude | undefined = undefined,
  C extends CharacterCount | undefined = undefined,
> = {
  include?: I;
  count?: C;
};

/* -------------------------------------------------------------------------------------------------
 * Character 角色 - 聚合
 * -----------------------------------------------------------------------------------------------*/

/** 角色可聚合字段 */
export type CharacterGroupField = "type" | "isPublished";

/** 角色聚合结果 */
export type CharacterGroupResult<F extends CharacterGroupField> = {
  [K in F]: Character[K];
} & {
  count: number;
};

/**
 * 列表查询参数
 *
 * 分页（Query） + CharacterFilter。
 */
export type ListCharactersQuery = Query<CharacterFilter>;
