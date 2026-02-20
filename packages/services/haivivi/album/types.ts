/** 专辑 */
export type Album = {
  /** 专辑 ID */
  id: string;
  /** 专辑标题 */
  title: string;
  /** 专辑描述，可选 */
  description: string | null;
  /** 封面图 URL */
  cover: string;
  /** 适合年龄，如 "3-6岁"，可选 */
  suitableAge: string | null;
  /** 关联曲目（AudioTrack）ID 列表 */
  audioTracks: string[];
  /** 创建时间 */
  createdAt: Date;
  /** 更新时间 */
  updatedAt: Date;
};
