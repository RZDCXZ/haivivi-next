import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * ChatTopic 聊天主题
 * -----------------------------------------------------------------------------------------------*/

/** 聊天主题关联的角色（Character）摘要 */
export type ChatTopicCharacter = {
  id: string;
  name: string;
  avatar: string | null;
};

/** 聊天主题（与 schema ChatTopic 一致） */
export type ChatTopic = {
  id: string;
  /** 主题名称 */
  name: string;
  /** 切换语（进入该主题时的触发语） */
  switchPrompt: string | null;
  /** 是否内置 */
  isBuiltin: boolean;
  /** 是否上架 */
  isPublished: boolean;
  /** 简介 */
  description: string | null;
  /** 头像（资源 URL） */
  avatar: string;
  /** 广告头像（资源 URL） */
  advertiseAvatar: string | null;
  /** 封面图（资源 URL） */
  cover: string | null;
  /** 主题颜色 */
  themeColor: string | null;
  /** 提示词 */
  prompt: string;
  /** 关联角色（Character） */
  characters: ChatTopicCharacter[];
  /** 创建时间 */
  createdAt: Date;
  /** 更新时间 */
  updatedAt: Date;
};

/** 更新聊天主题输入 */
export type UpdateChatTopicInput = Partial<
  Omit<ChatTopic, "id" | "characters" | "createdAt" | "updatedAt">
>;

/** 聊天主题筛选条件 */
export type ChatTopicFilter = {
  q?: string; // 按名称模糊搜索
  isBuiltin?: boolean; // 是否内置
  isPublished?: boolean; // 是否上架
  characters?: string | string[]; // 关联角色（Character）ID
};

/** 聊天主题可聚合字段 */
export type ChatTopicGroupField = "isBuiltin" | "isPublished" | "characters";

/** 聊天主题聚合结果（characters 经 JOIN 展开后为单个 character ID，而非原始 ChatTopicCharacter[]） */
export type ChatTopicGroupResult<F extends ChatTopicGroupField> = {
  [K in F]: K extends "characters" ? string : ChatTopic[K];
} & {
  count: number;
};

/** 聊天主题列表查询参数 */
export type ListChatTopicsQuery = Query<ChatTopicFilter>;
