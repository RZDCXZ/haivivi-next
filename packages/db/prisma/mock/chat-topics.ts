/**
 * 聊天主题 Mock 数据
 *
 * - 固定 ID，支持幂等 upsert
 * - 12 条数据，涵盖内置/非内置、上架/未上架
 * - roleIds 用于 seed 时建立多对多关联（非 Prisma 类型字段）
 */

/** 聊天主题 seed 数据，roleIds 由 seed 函数处理关联 */
export type ChatTopicSeed = {
  id: string;
  name: string;
  image?: string;
  prompt?: string;
  description?: string;
  roleIds: string[];
  isBuiltin: boolean;
  isPublished: boolean;
};

export const mockChatTopics: ChatTopicSeed[] = [
  {
    id: "mock_chat_topic_01",
    name: "日常陪伴",
    image: "https://picsum.photos/seed/chat01/200",
    prompt: "让我们开始今天的聊天吧！",
    description:
      "适合日常对话的温馨主题，陪伴孩子度过每一天。包含问候、分享日常、聊兴趣爱好等多种对话场景，让孩子在轻松愉快的氛围中提高表达能力和社交技巧",
    roleIds: ["mock_role_01", "mock_role_02"],
    isBuiltin: true,
    isPublished: true,
  },
  {
    id: "mock_chat_topic_02",
    name: "睡前故事",
    image: "https://picsum.photos/seed/chat02/200",
    prompt: "夜深了，让我给你讲个故事吧～",
    description: "专为睡前设计的温柔主题，帮助孩子进入甜美梦乡",
    roleIds: ["mock_role_01"],
    isBuiltin: true,
    isPublished: true,
  },
  {
    id: "mock_chat_topic_03",
    name: "科学探索",
    image: "https://picsum.photos/seed/chat03/200",
    prompt: "来一起探索科学的奥秘！",
    description: "激发好奇心，带领孩子走进科学世界",
    roleIds: ["mock_role_02", "mock_role_03"],
    isBuiltin: true,
    isPublished: true,
  },
  {
    id: "mock_chat_topic_04",
    name: "英语角",
    image: "https://picsum.photos/seed/chat04/200",
    prompt: "Let's practice English together!",
    description: "沉浸式英语对话练习，轻松提升口语能力",
    roleIds: ["mock_role_04"],
    isBuiltin: true,
    isPublished: false,
  },
  {
    id: "mock_chat_topic_05",
    name: "情绪管理",
    image: "https://picsum.photos/seed/chat05/200",
    prompt: "今天感觉怎么样？跟我聊聊吧",
    description: "帮助孩子认识和管理情绪的温暖主题",
    roleIds: ["mock_role_01", "mock_role_05"],
    isBuiltin: true,
    isPublished: true,
  },
  {
    id: "mock_chat_topic_06",
    name: "数学乐园",
    image: "https://picsum.photos/seed/chat06/200",
    prompt: "数字世界真奇妙，一起来玩吧！",
    description: "趣味数学挑战，让计算变得有趣",
    roleIds: ["mock_role_03"],
    isBuiltin: true,
    isPublished: false,
  },
  {
    id: "mock_chat_topic_07",
    name: "冒险物语",
    image: "https://picsum.photos/seed/chat07/200",
    prompt: "勇士，准备好出发了吗？",
    description:
      "互动式冒险故事主题，孩子可以决定故事走向。每一个选择都会带来不同的结局，培养孩子的决策能力和想象力，同时锻炼阅读理解和逻辑思维能力",
    roleIds: ["mock_role_02", "mock_role_06"],
    isBuiltin: false,
    isPublished: true,
  },
  {
    id: "mock_chat_topic_08",
    name: "美食厨房",
    image: "https://picsum.photos/seed/chat08/200",
    prompt: "今天想做什么好吃的？",
    description: "和孩子一起学做简单美味的料理",
    roleIds: [],
    isBuiltin: false,
    isPublished: true,
  },
  {
    id: "mock_chat_topic_09",
    name: "音乐时光",
    image: "https://picsum.photos/seed/chat09/200",
    prompt: "让我们一起感受音乐的魅力～",
    description:
      "认识各种乐器的音色特点、学唱经典和流行歌曲、通过拍手跺脚感受不同节奏型的音乐启蒙主题，激发孩子对音乐的热爱与创造力",
    roleIds: ["mock_role_07"],
    isBuiltin: false,
    isPublished: false,
  },
  {
    id: "mock_chat_topic_10",
    name: "自然观察",
    image: "https://picsum.photos/seed/chat10/200",
    prompt: "大自然有好多秘密等着我们发现！",
    description: "带领孩子观察自然，认识动植物",
    roleIds: ["mock_role_02", "mock_role_08"],
    isBuiltin: false,
    isPublished: true,
  },
  {
    id: "mock_chat_topic_11",
    name: "太空漫游",
    image: "https://picsum.photos/seed/chat11/200",
    prompt: "3、2、1，发射！我们去太空看看！",
    description:
      "从认识太阳系八大行星到了解黑洞、星云和银河系的奥秘，通过生动有趣的对话方式带领孩子探索浩瀚宇宙，点燃对天文学的热情",
    roleIds: ["mock_role_03", "mock_role_09"],
    isBuiltin: false,
    isPublished: true,
  },
  {
    id: "mock_chat_topic_12",
    name: "手工创意",
    image: "https://picsum.photos/seed/chat12/200",
    prompt: "动动小手，创造奇迹！",
    description: "简单有趣的手工制作指导",
    roleIds: [],
    isBuiltin: false,
    isPublished: false,
  },
];
