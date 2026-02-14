/**
 * 小塑像 Mock 数据
 *
 * - 固定 ID，支持幂等 upsert
 */

import type { Prisma } from "../../generated/client";

/** Mock 数据要求 id 必填，确保固定 ID 幂等 */
type FigurineSeed = Prisma.FigurineCreateInput & { id: string };

export const mockFigurines: FigurineSeed[] = [
  {
    id: "mock_figurine_01",
    name: "小贝",
    figure: "https://picsum.photos/seed/fig01/200",
    cover: "https://picsum.photos/seed/cover01/400/200",
    avatar: "https://picsum.photos/seed/avatar01/100",
  },
  {
    id: "mock_figurine_02",
    name: "小乐",
    figure: "https://picsum.photos/seed/fig02/200",
    cover: "https://picsum.photos/seed/cover02/400/200",
    avatar: "https://picsum.photos/seed/avatar02/100",
  },
  {
    id: "mock_figurine_03",
    name: "小星",
    figure: "https://picsum.photos/seed/fig03/200",
    cover: "https://picsum.photos/seed/cover03/400/200",
    avatar: "https://picsum.photos/seed/avatar03/100",
  },
  {
    id: "mock_figurine_04",
    name: "小萌",
    figure: "https://picsum.photos/seed/fig04/200",
    cover: "https://picsum.photos/seed/cover04/400/200",
    avatar: "https://picsum.photos/seed/avatar04/100",
  },
];
