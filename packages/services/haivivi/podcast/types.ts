import type { Query } from "../../types";

/* -------------------------------------------------------------------------------------------------
 * Podcast 播客
 * -----------------------------------------------------------------------------------------------*/

/** 播客关联角色简要信息 */
export type PodcastCharacter = {
  id: string;
  name: string;
  avatar: string;
};

/** 播客 */
export type Podcast = {
  id: string;
  title: string;
  startTime: Date;
  endTime: Date;
  description: string;
  cover: string | null;
  prompt: string;
  participantCount: number;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
};

/** 播客选项（供筛选下拉等使用） */
export type PodcastOption = Pick<Podcast, "id" | "title">;

/** Podcast 可包含的关联 */
export type PodcastInclude = {
  characters?: boolean;
};

/** 根据 include 参数推断返回类型 */
export type PodcastWithIncludes<
  I extends PodcastInclude | undefined = undefined,
> = I extends { characters: true }
  ? Podcast & { characters: PodcastCharacter[] }
  : Podcast;

/** 创建播客输入 */
export type CreatePodcastInput = Omit<
  Podcast,
  "id" | "createdAt" | "updatedAt"
>;

/** 更新播客输入 */
export type UpdatePodcastInput = Partial<CreatePodcastInput>;

/** 播客筛选条件 */
export type PodcastFilter = {
  q?: string;
  isPublished?: boolean;
  characters?: string | string[];
};

/** 播客可聚合字段 */
export type PodcastGroupField = "isPublished" | "characters";

/** 播客聚合结果（characters 经 JOIN 展开后为单个 character ID） */
export type PodcastGroupResult<F extends PodcastGroupField> = {
  [K in F]: K extends keyof Podcast ? Podcast[K] : string;
} & {
  count: number;
};

/** 播客列表查询参数 */
export type ListPodcastsQuery<
  I extends PodcastInclude | undefined = undefined,
> = Query<PodcastFilter> & { include?: I };
