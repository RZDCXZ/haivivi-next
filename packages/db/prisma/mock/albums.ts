/**
 * 专辑 Mock 数据
 *
 * - 固定 ID，支持幂等 upsert
 * - 每个专辑关联若干 mock_song_XX ID
 */

import type { Prisma } from "../../generated/client";

/** Mock 数据要求 id 必填，确保固定 ID 幂等 */
type AlbumSeed = Prisma.AlbumCreateInput & { id: string };

export const mockAlbums: AlbumSeed[] = [
  {
    id: "mock_album_01",
    title: "经典儿歌精选",
    songs: [
      "mock_song_02",
      "mock_song_03",
      "mock_song_04",
      "mock_song_10",
      "mock_song_15",
      "mock_song_23",
    ],
  },
  {
    id: "mock_album_02",
    title: "古典钢琴名曲",
    songs: [
      "mock_song_01",
      "mock_song_14",
      "mock_song_19",
      "mock_song_22",
      "mock_song_28",
      "mock_song_30",
    ],
  },
  {
    id: "mock_album_03",
    title: "睡前安眠曲",
    songs: [
      "mock_song_06",
      "mock_song_14",
      "mock_song_16",
      "mock_song_20",
      "mock_song_30",
    ],
  },
  {
    id: "mock_album_04",
    title: "自然主题儿歌",
    songs: [
      "mock_song_03",
      "mock_song_05",
      "mock_song_11",
      "mock_song_16",
      "mock_song_18",
    ],
  },
  {
    id: "mock_album_05",
    title: "柴可夫斯基精选",
    songs: ["mock_song_12", "mock_song_17", "mock_song_26"],
  },
  {
    id: "mock_album_06",
    title: "贝多芬经典",
    songs: ["mock_song_09", "mock_song_14", "mock_song_22"],
  },
  {
    id: "mock_album_07",
    title: "亲子互动游戏歌",
    songs: ["mock_song_07", "mock_song_08", "mock_song_13", "mock_song_29"],
  },
  {
    id: "mock_album_08",
    title: "节日与故事",
    songs: ["mock_song_21", "mock_song_23", "mock_song_25", "mock_song_27"],
  },
];
