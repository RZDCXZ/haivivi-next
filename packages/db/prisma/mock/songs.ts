/**
 * 曲库 Mock 数据
 *
 * - 固定 ID，支持幂等 upsert
 * - 基于真实音乐场景的曲目数据
 */

import type { Prisma, ShelfStatus } from "../../generated/client";

/** Mock 数据要求 id 必填，确保固定 ID 幂等 */
type SongSeed = Prisma.SongCreateInput & { id: string };

export const mockSongs: SongSeed[] = [
  {
    id: "mock_song_01",
    title: "小星星变奏曲",
    tags: ["古典", "钢琴", "儿童"],
    author: "莫扎特",
    status: "put" as ShelfStatus,
  },
  {
    id: "mock_song_02",
    title: "两只老虎",
    tags: ["儿歌", "经典"],
    author: "传统民歌",
    status: "put" as ShelfStatus,
  },
  {
    id: "mock_song_03",
    title: "春天在哪里",
    tags: ["儿歌", "自然"],
    author: "潘振声",
    status: "put" as ShelfStatus,
  },
  {
    id: "mock_song_04",
    title: "世上只有妈妈好",
    tags: ["儿歌", "亲情"],
    author: "林国雄",
    status: "put" as ShelfStatus,
  },
  {
    id: "mock_song_05",
    title: "小燕子",
    tags: ["儿歌", "经典", "自然"],
    author: "王路",
    status: "remove" as ShelfStatus,
  },
  {
    id: "mock_song_06",
    title: "摇篮曲",
    tags: ["古典", "睡眠"],
    author: "勃拉姆斯",
    status: "put" as ShelfStatus,
  },
  {
    id: "mock_song_07",
    title: "数鸭子",
    tags: ["儿歌", "数字"],
    author: "胡小环",
    status: "put" as ShelfStatus,
  },
  {
    id: "mock_song_08",
    title: "拔萝卜",
    tags: ["儿歌", "游戏"],
    author: "传统民歌",
    status: "remove" as ShelfStatus,
  },
  {
    id: "mock_song_09",
    title: "欢乐颂",
    tags: ["古典", "合唱"],
    author: "贝多芬",
    status: "put" as ShelfStatus,
  },
  {
    id: "mock_song_10",
    title: "让我们荡起双桨",
    tags: ["儿歌", "经典", "校园"],
    author: "刘炽",
    status: "put" as ShelfStatus,
  },
  {
    id: "mock_song_11",
    title: "蜗牛与黄鹂鸟",
    tags: ["儿歌", "自然", "经典"],
    author: "林建昌",
    status: "put" as ShelfStatus,
  },
  {
    id: "mock_song_12",
    title: "四季歌",
    tags: ["古典", "钢琴"],
    author: "柴可夫斯基",
    status: "put" as ShelfStatus,
  },
  {
    id: "mock_song_13",
    title: "找朋友",
    tags: ["儿歌", "游戏", "社交"],
    author: "传统民歌",
    status: "remove" as ShelfStatus,
  },
  {
    id: "mock_song_14",
    title: "月光奏鸣曲",
    tags: ["古典", "钢琴", "睡眠"],
    author: "贝多芬",
    status: "put" as ShelfStatus,
  },
  {
    id: "mock_song_15",
    title: "小毛驴",
    tags: ["儿歌", "经典"],
    author: "林重冏",
    status: "put" as ShelfStatus,
  },
  {
    id: "mock_song_16",
    title: "虫儿飞",
    tags: ["儿歌", "自然", "睡眠"],
    author: "陈光荣",
    status: "put" as ShelfStatus,
  },
  {
    id: "mock_song_17",
    title: "天鹅湖",
    tags: ["古典", "舞蹈"],
    author: "柴可夫斯基",
    status: "put" as ShelfStatus,
  },
  {
    id: "mock_song_18",
    title: "采蘑菇的小姑娘",
    tags: ["儿歌", "自然", "经典"],
    author: "谷建芬",
    status: "remove" as ShelfStatus,
  },
  {
    id: "mock_song_19",
    title: "卡农",
    tags: ["古典", "钢琴"],
    author: "帕赫贝尔",
    status: "put" as ShelfStatus,
  },
  {
    id: "mock_song_20",
    title: "一闪一闪亮晶晶",
    tags: ["儿歌", "睡眠", "英文"],
    author: "Jane Taylor",
    status: "put" as ShelfStatus,
  },
  {
    id: "mock_song_21",
    title: "丑小鸭",
    tags: ["儿歌", "故事"],
    author: "潘振声",
    status: "put" as ShelfStatus,
  },
  {
    id: "mock_song_22",
    title: "献给爱丽丝",
    tags: ["古典", "钢琴"],
    author: "贝多芬",
    status: "put" as ShelfStatus,
  },
  {
    id: "mock_song_23",
    title: "小兔子乖乖",
    tags: ["儿歌", "经典", "故事"],
    author: "传统民歌",
    status: "put" as ShelfStatus,
  },
  {
    id: "mock_song_24",
    title: "G弦上的咏叹调",
    tags: ["古典", "小提琴"],
    author: "巴赫",
    status: "put" as ShelfStatus,
  },
  {
    id: "mock_song_25",
    title: "外婆的澎湖湾",
    tags: ["儿歌", "亲情", "经典"],
    author: "叶佳修",
    status: "put" as ShelfStatus,
  },
  {
    id: "mock_song_26",
    title: "胡桃夹子进行曲",
    tags: ["古典", "舞蹈"],
    author: "柴可夫斯基",
    status: "remove" as ShelfStatus,
  },
  {
    id: "mock_song_27",
    title: "新年好",
    tags: ["儿歌", "节日"],
    author: "传统民歌",
    status: "put" as ShelfStatus,
  },
  {
    id: "mock_song_28",
    title: "土耳其进行曲",
    tags: ["古典", "钢琴"],
    author: "莫扎特",
    status: "put" as ShelfStatus,
  },
  {
    id: "mock_song_29",
    title: "粉刷匠",
    tags: ["儿歌", "游戏"],
    author: "传统民歌",
    status: "remove" as ShelfStatus,
  },
  {
    id: "mock_song_30",
    title: "梦幻曲",
    tags: ["古典", "钢琴", "睡眠"],
    author: "舒曼",
    status: "put" as ShelfStatus,
  },
];
