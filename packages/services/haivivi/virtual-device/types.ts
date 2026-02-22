import type { CharacterGender } from "@repo/db";

/* -------------------------------------------------------------------------------------------------
 * VirtualDevice 记忆体
 * -----------------------------------------------------------------------------------------------*/

/** child JSON 结构 */
export type VirtualDeviceChild = {
  /** 姓名 */
  name: string;
  /** 推断年龄 */
  calcAge: number;
  /** 生日 */
  birthday: Date;
  /** 性别 */
  gender: CharacterGender;
  /** 亲子关系 */
  relationship?: string;
  /** 头像地址 */
  avatarUrl?: string;
};

/** 记忆体 */
export type VirtualDevice = {
  id: string;
  /** 记忆体名 */
  name: string;
  /** 孩童信息（JSON） */
  child?: VirtualDeviceChild | null;
  /** 头像 */
  avatar?: string | null;
  /** 创建时间 */
  createdAt: Date;
  /** 更新时间 */
  updatedAt: Date;
};
