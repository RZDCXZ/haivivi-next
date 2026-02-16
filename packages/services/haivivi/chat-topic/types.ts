import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * ChatTopic 聊天主题
 * -----------------------------------------------------------------------------------------------*/

/** 聊天主题关联的角色摘要 */
export type ChatTopicRole = {
  id: string;
  name: string;
  avatar: string | null;
};

/** 聊天主题 */
export type ChatTopic = {
  id: string;
  name: string; // 主题名称
  image: string | null; // 头像/封面图 URL
  prompt: string | null; // 切换语
  description: string | null; // 简介
  roles: ChatTopicRole[]; // 关联角色
  isBuiltin: boolean; // 是否内置
  isPublished: boolean; // 是否上架
  createdAt: Date; // 创建时间
  updatedAt: Date; // 更新时间
};

/** 聊天主题筛选条件 */
export type ChatTopicFilter = {
  q?: string; // 按名称模糊搜索
  isBuiltin?: boolean; // 是否内置
  isPublished?: boolean; // 是否上架
  roles?: string | string[]; // 关联角色 ID
};

/** 聊天主题可聚合字段 */
export type ChatTopicGroupField = "isBuiltin" | "isPublished" | "roles";

/** 聊天主题聚合结果（roles 经 JOIN 展开后为单个 role ID，而非原始 ChatTopicRole[]） */
export type ChatTopicGroupResult<F extends ChatTopicGroupField> = {
  [K in F]: K extends "roles" ? string : ChatTopic[K];
} & {
  count: number;
};

/** 聊天主题列表查询参数 */
export type ListChatTopicsQuery = Query<ChatTopicFilter>;
