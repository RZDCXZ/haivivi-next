import type { CharacterReturn } from "@repo/services/haivivi";

/** 角色列表页数据项 */
export type CharacterListItem = CharacterReturn<
  { tags: true; voices: true },
  {
    figurines: true;
    chatTopics: true;
    albums: true;
    podcasts: true;
    productSeries: true;
    triggers: true;
  }
>;
