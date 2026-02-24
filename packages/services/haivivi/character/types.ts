import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * Character 角色 - 枚举
 * -----------------------------------------------------------------------------------------------*/

/** 角色类型：经典 IP / 自定义 */
export const CharacterType = {
  /** 经典 IP */
  IP: "IP",
  /** 自定义 */
  CUSTOM: "CUSTOM",
} as const;

export type CharacterType = (typeof CharacterType)[keyof typeof CharacterType];

/** 角色性别 */
export const CharacterGender = {
  /** 男 */
  MALE: "MALE",
  /** 女 */
  FEMALE: "FEMALE",
  /** 未知 */
  UNKNOWN: "UNKNOWN",
} as const;

export type CharacterGender =
  (typeof CharacterGender)[keyof typeof CharacterGender];

/* -------------------------------------------------------------------------------------------------
 * Character 角色 - 实体与入参
 * -----------------------------------------------------------------------------------------------*/

/**
 * 角色实体
 *
 * 服务层类型，与 DB 解耦；DB 结果需经 toCharacter 转换。
 */
export type Character = {
  /** 主键 */
  id: string;
  /** 名称 */
  name: string;
  /** 类型（IP / 自定义） */
  type: CharacterType;
  /** 是否内置 */
  isBuiltin: boolean;
  /** 是否上架 */
  isPublished: boolean;
  /** 性别 */
  gender: CharacterGender;
  /** 年龄 */
  age: number | null;
  /** 自定义年龄 */
  customAge: string | null;
  /** 介绍 */
  intro: string;
  /** 故事 */
  story: string | null;
  /** 头像（资源 URL，可为图片或其他类型文件） */
  avatar: string;
  /** 广告头像（资源 URL，可为图片或其他类型文件） */
  advertiseAvatar: string | null;
  /** 肖像图（资源 URL，可为图片或其他类型文件） */
  portrait: string | null;
  /** 背景（资源 URL，可为图片或其他类型文件） */
  background: string | null;
  /** 是否布局大图展示 */
  isLayoutLarge: boolean;
  /** 背景颜色 */
  bgColor: string | null;
  /** 搜索关键字 */
  keywords: string | null;
  /** 其他语言 */
  otherLanguages: string[];
  /** 角色提示词 */
  prompt: string;
  /** 设计者名称 */
  designerName: string;
  /** 设计者头像（资源 URL，可为图片或其他类型文件） */
  designerAvatar: string;
  /** 动画者名称 */
  animatorName: string;
  /** 动画者头像（资源 URL，可为图片或其他类型文件） */
  animatorAvatar: string;
  /** 创建时间 */
  createdAt: Date;
  /** 更新时间 */
  updatedAt: Date;
};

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

/** 角色标签 */
export type CharacterTag = {
  id: string;
  name: string;
  color: string;
};

/** 角色声音 */
export type CharacterVoice = {
  id: string;
  name: string;
};

/** 列表项（包含关联字段与计数） */
export type CharacterListItem = Character & {
  tags: CharacterTag[];
  voices: CharacterVoice[];
  _count: {
    figurines: number;
    chatTopics: number;
    albums: number;
    podcasts: number;
    productSeries: number;
    triggers: number;
  };
};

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
