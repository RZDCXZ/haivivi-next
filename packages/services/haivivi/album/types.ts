/** 专辑 */
export type Album = {
  id: string;
  title: string; // 专辑标题
  songs: string[]; // 关联曲目 ID 列表
  createdAt: Date; // 创建时间
  updatedAt: Date; // 更新时间
};
