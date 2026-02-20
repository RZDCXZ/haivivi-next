/**
 * 专辑 Mock 数据
 *
 * - 固定 ID，支持幂等 upsert
 * - 每个专辑关联若干 mock_audio_track_XX ID
 */

import type { Prisma } from "../../generated/client";

/** Mock 数据要求 id 必填，确保固定 ID 幂等 */
type AlbumSeed = Prisma.AlbumCreateInput & { id: string };

export const mockAlbums: AlbumSeed[] = [
  {
    id: "mock_album_01",
    title: "经典儿歌精选",
    description: "收录多首传唱度高的经典儿歌，适合亲子共听。",
    cover:
      "https://static.haivivi.cn/bubblepal/ct/6971c00a8c961c407f4aece9/ma/c/1769077617958_13479977.png",
    suitableAge: "3-6岁",
    audioTracks: [
      "mock_audio_track_02",
      "mock_audio_track_03",
      "mock_audio_track_04",
      "mock_audio_track_10",
      "mock_audio_track_15",
      "mock_audio_track_23",
    ],
  },
  {
    id: "mock_album_02",
    title: "古典钢琴名曲",
    description: "莫扎特、贝多芬等大师的钢琴小品，陶冶情操。",
    cover:
      "https://static.haivivi.cn/bubblepal/ct/69685702e68627e7f78e77f0/ma/c/1768541915256_dc2501ea.png",
    suitableAge: "5-12岁",
    audioTracks: [
      "mock_audio_track_01",
      "mock_audio_track_14",
      "mock_audio_track_19",
      "mock_audio_track_22",
      "mock_audio_track_28",
      "mock_audio_track_30",
    ],
  },
  {
    id: "mock_album_03",
    title: "睡前安眠曲",
    description: "轻柔舒缓的曲目，帮助孩子放松入眠。",
    cover:
      "https://static.haivivi.cn/bubblepal/ct/6964934c865a0d0b2a6fee07/ma/c/1768546885597_d920ee2e.png",
    suitableAge: "0-6岁",
    audioTracks: [
      "mock_audio_track_06",
      "mock_audio_track_14",
      "mock_audio_track_16",
      "mock_audio_track_20",
      "mock_audio_track_30",
    ],
  },
  {
    id: "mock_album_04",
    title: "自然主题儿歌",
    description: "春天在哪里、小燕子等自然主题经典。",
    cover:
      "https://static.haivivi.cn/bubblepal/ct/69649330865a0d0b2a6fe672/ma/c/1768546877581_1ee969c7.png",
    suitableAge: "3-8岁",
    audioTracks: [
      "mock_audio_track_03",
      "mock_audio_track_05",
      "mock_audio_track_11",
      "mock_audio_track_16",
      "mock_audio_track_18",
    ],
  },
  {
    id: "mock_album_05",
    title: "柴可夫斯基精选",
    description: "四季、胡桃夹子等柴可夫斯基代表作品片段。",
    cover:
      "https://static.haivivi.cn/bubblepal/ct/696493119dd2dfda382b499a/ma/c/1768546866714_d0b5d3c0.png",
    suitableAge: "6-12岁",
    audioTracks: [
      "mock_audio_track_12",
      "mock_audio_track_17",
      "mock_audio_track_26",
    ],
  },
  {
    id: "mock_album_06",
    title: "贝多芬经典",
    description: "欢乐颂等贝多芬名曲，适合音乐启蒙。",
    cover:
      "https://static.haivivi.cn/bubblepal/ct/6971c00a8c961c407f4aece9/ma/c/1769077617958_13479977.png",
    suitableAge: "5-12岁",
    audioTracks: [
      "mock_audio_track_09",
      "mock_audio_track_14",
      "mock_audio_track_22",
    ],
  },
  {
    id: "mock_album_07",
    title: "亲子互动游戏歌",
    description: "数鸭子、找朋友等适合边唱边玩的曲目。",
    cover:
      "https://static.haivivi.cn/bubblepal/ct/69685702e68627e7f78e77f0/ma/c/1768541915256_dc2501ea.png",
    suitableAge: "2-6岁",
    audioTracks: [
      "mock_audio_track_07",
      "mock_audio_track_08",
      "mock_audio_track_13",
      "mock_audio_track_29",
    ],
  },
  {
    id: "mock_album_08",
    title: "节日与故事",
    description: "节日与故事类儿歌与古典选段。",
    cover:
      "https://static.haivivi.cn/bubblepal/ct/6964934c865a0d0b2a6fee07/ma/c/1768546885597_d920ee2e.png",
    suitableAge: "4-10岁",
    audioTracks: [
      "mock_audio_track_21",
      "mock_audio_track_23",
      "mock_audio_track_25",
      "mock_audio_track_27",
    ],
  },
];
