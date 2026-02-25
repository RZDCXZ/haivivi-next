import type { Character, ChatTopic } from "@repo/db";

import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * ChatTopic 聊天主题 - Prisma re-exports
 * -----------------------------------------------------------------------------------------------*/

export type { ChatTopic };

/**
 * 更新聊天主题入参
 *
 * 字段均可选。
 */
export type UpdateChatTopicInput = Partial<
  Omit<ChatTopic, "id" | "createdAt" | "updatedAt">
>;

/**
 * 列表/统计筛选条件
 *
 * 用于 listChatTopics、countChatTopics 的 where。
 */
export type ChatTopicFilter = {
  /** 按名称模糊搜索 */
  q?: string;
  /** 是否内置 */
  isBuiltin?: boolean;
  /** 是否上架 */
  isPublished?: boolean;
  /** 关联角色 ID（支持单个或数组） */
  characters?: string | string[];
};

/* -------------------------------------------------------------------------------------------------
 * ChatTopic 聊天主题 - 动态 Include
 * -----------------------------------------------------------------------------------------------*/

/** 聊天主题可包含的关联 */
export type ChatTopicInclude = {
  characters?: boolean;
};

/** 聊天主题关联实体映射 */
export type ChatTopicRelations = {
  characters: Character[];
};

/** 根据 ChatTopicInclude 提取关联字段 */
type PickRelations<I extends ChatTopicInclude | undefined> =
  I extends ChatTopicInclude
    ? {
        [K in keyof ChatTopicRelations as I[K & keyof I] extends true
          ? K
          : never]: ChatTopicRelations[K];
      }
    : unknown;

/** 根据 include 推断聊天主题返回类型 */
export type ChatTopicReturn<
  I extends ChatTopicInclude | undefined = undefined,
> = ChatTopic & PickRelations<I>;

/** listChatTopics / getChatTopic 共用的 options */
export type ChatTopicsOptions<
  I extends ChatTopicInclude | undefined = undefined,
> = {
  include?: I;
};

/* -------------------------------------------------------------------------------------------------
 * ChatTopic 聊天主题 - 聚合
 * -----------------------------------------------------------------------------------------------*/

/** 聊天主题可聚合字段 */
export type ChatTopicGroupField = "isBuiltin" | "isPublished" | "characters";

/** 聚合字段值类型映射 */
type ChatTopicGroupFieldType = {
  isBuiltin: boolean;
  isPublished: boolean;
  characters: string;
};

/** 聊天主题聚合结果 */
export type ChatTopicGroupResult<F extends ChatTopicGroupField> = {
  [K in F]: ChatTopicGroupFieldType[K];
} & {
  count: number;
};

/**
 * 列表查询参数
 *
 * 分页（Query） + ChatTopicFilter。
 */
export type ListChatTopicsQuery = Query<ChatTopicFilter>;
