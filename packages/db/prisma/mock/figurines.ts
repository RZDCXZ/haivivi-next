/**
 * 小塑像 Mock 数据（共 30 条）
 *
 * - characterId 对应 mock/characters
 */

import type { Prisma } from "../../generated/client";

/** Mock 数据要求 id 必填，确保固定 ID 幂等 */
type FigurineSeed = Prisma.FigurineCreateManyInput & { id: string };

export const mockFigurines: FigurineSeed[] = [
  {
    id: "mock_figurine_01",
    name: "Cailawa 财来娃",
    characterId: "mock_character_04",
    isBuiltin: true,
    figure:
      "https://static.haivivi.cn/bubblepal/fig/6969da41b8bf1f4feacf74f9/ma/fig/1769674426663_75adc647.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/fig/6969da41b8bf1f4feacf74f9/ma/c/1769674716338_26c6891c.png",
    avatar:
      "https://static.haivivi.cn/bubblepal/fig/6969da41b8bf1f4feacf74f9/ma/a/1769674762062_741e9550.png",
  },
  {
    id: "mock_figurine_02",
    name: "小贝",
    characterId: "mock_character_06",
    isBuiltin: true,
    figure:
      "https://static.haivivi.cn/bubblepal/fig/694cf9a41ada8923d8329b26/ma/fig/1766927089237_d6d0203e.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/fig/694cf9a41ada8923d8329b26/ma/c/1766989227436_a8e031e0.jpg",
    avatar:
      "https://static.haivivi.cn/bubblepal/fig/694cf9a41ada8923d8329b26/ma/a/1766989241714_8aed4ab7.png",
  },
  {
    id: "mock_figurine_03",
    name: "曦曦",
    characterId: "mock_character_11",
    isBuiltin: false,
    figure:
      "https://static.haivivi.cn/bubblepal/vc/69081a87f4fe454ebb2e062d/a/1762151221882_b343e096.png",
    cover:
      "https://static.haivivi.cn/bubblepal/vc/69081a87f4fe454ebb2e062d/a/1762151221882_b343e096.png",
    avatar:
      "https://static.haivivi.cn/bubblepal/vc/69081a87f4fe454ebb2e062d/a/1762157545857_a3c2ecee.png",
  },
  {
    id: "mock_figurine_04",
    name: "酷洛米",
    characterId: "mock_character_12",
    isBuiltin: true,
    figure:
      "https://static.haivivi.cn/bubblepal/fig/68e8bef3a67d766da90aef80/ma/fig/1766653922876_494ec9b3.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/portal/figure/1760083713906_a530a008.jpg",
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/figure/1760083721229_711b9e94.jpg",
  },
  {
    id: "mock_figurine_05",
    name: "玉桂狗",
    characterId: "mock_character_49",
    isBuiltin: false,
    figure:
      "https://static.haivivi.cn/bubblepal/fig/68e89e9c9f3018cb9075932b/ma/fig/1766654120178_9729ba1b.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/portal/figure/1760083681185_79005135.jpg",
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/figure/1760083686468_08fa08ef.jpg",
  },
  {
    id: "mock_figurine_06",
    name: "泡泡",
    characterId: "mock_character_18",
    isBuiltin: true,
    figure:
      "https://static.haivivi.cn/bubblepal/fig/6880b7ca69767b0001c2453b/ma/fig/1762322581821_689acc93.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/resource/1753266589306_9efb730f.png",
    avatar:
      "https://static.haivivi.cn/bubblepal/resource/1753266598053_23b9324b.png",
  },
  {
    id: "mock_figurine_07",
    name: "小迪",
    characterId: "mock_character_16",
    isBuiltin: false,
    figure:
      "https://static.haivivi.cn/bubblepal/portal/resources/1754478539782_91ca1e45.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/resource/1753250369188_ff224381.png",
    avatar:
      "https://static.haivivi.cn/bubblepal/resource/1753250378564_c742659c.png",
  },
  {
    id: "mock_figurine_08",
    name: "小赛",
    characterId: "mock_character_17",
    isBuiltin: true,
    figure:
      "https://static.haivivi.cn/bubblepal/fig/688077f069767b0001ad025e/ma/fig/1762322537479_2d737cd1.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/resource/1753249766381_9ab953f1.png",
    avatar:
      "https://static.haivivi.cn/bubblepal/resource/1753250395654_4f307195.png",
  },
  {
    id: "mock_figurine_09",
    name: "马奔奔·福气",
    characterId: "mock_character_01",
    isBuiltin: true,
    figure:
      "https://static.haivivi.cn/bubblepal/fig/6969da41b8bf1f4feacf74f9/ma/fig/1769674426663_75adc647.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/fig/6969da41b8bf1f4feacf74f9/ma/c/1769674716338_26c6891c.png",
    avatar:
      "https://static.haivivi.cn/bubblepal/fig/6969da41b8bf1f4feacf74f9/ma/a/1769674762062_741e9550.png",
  },
  {
    id: "mock_figurine_10",
    name: "辩论能手微微",
    characterId: "mock_character_02",
    isBuiltin: false,
    figure:
      "https://static.haivivi.cn/bubblepal/vc/69081a87f4fe454ebb2e062d/a/1762151221882_b343e096.png",
    cover:
      "https://static.haivivi.cn/bubblepal/vc/69081a87f4fe454ebb2e062d/a/1762151221882_b343e096.png",
    avatar:
      "https://static.haivivi.cn/bubblepal/vc/69081a87f4fe454ebb2e062d/a/1762157545857_a3c2ecee.png",
  },
  {
    id: "mock_figurine_11",
    name: "奶龙·马力全开",
    characterId: "mock_character_03",
    isBuiltin: false,
    figure:
      "https://static.haivivi.cn/bubblepal/fig/694cf9a41ada8923d8329b26/ma/fig/1766927089237_d6d0203e.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/fig/694cf9a41ada8923d8329b26/ma/c/1766989227436_a8e031e0.jpg",
    avatar:
      "https://static.haivivi.cn/bubblepal/fig/694cf9a41ada8923d8329b26/ma/a/1766989241714_8aed4ab7.png",
  },
  {
    id: "mock_figurine_12",
    name: "梁小溪",
    characterId: "mock_character_05",
    isBuiltin: true,
    figure:
      "https://static.haivivi.cn/bubblepal/vc/69081a87f4fe454ebb2e062d/a/1762151221882_b343e096.png",
    cover:
      "https://static.haivivi.cn/bubblepal/vc/69081a87f4fe454ebb2e062d/a/1762151221882_b343e096.png",
    avatar:
      "https://static.haivivi.cn/bubblepal/vc/69081a87f4fe454ebb2e062d/a/1762157545857_a3c2ecee.png",
  },
  {
    id: "mock_figurine_13",
    name: "云舟仙子",
    characterId: "mock_character_07",
    isBuiltin: false,
    figure:
      "https://static.haivivi.cn/bubblepal/fig/68e8bef3a67d766da90aef80/ma/fig/1766653922876_494ec9b3.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/portal/figure/1760083713906_a530a008.jpg",
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/figure/1760083721229_711b9e94.jpg",
  },
  {
    id: "mock_figurine_14",
    name: "小葵",
    characterId: "mock_character_08",
    isBuiltin: true,
    figure:
      "https://static.haivivi.cn/bubblepal/fig/68e89e9c9f3018cb9075932b/ma/fig/1766654120178_9729ba1b.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/portal/figure/1760083681185_79005135.jpg",
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/figure/1760083686468_08fa08ef.jpg",
  },
  {
    id: "mock_figurine_15",
    name: "魔术师小天",
    characterId: "mock_character_09",
    isBuiltin: false,
    figure:
      "https://static.haivivi.cn/bubblepal/portal/resources/1754478539782_91ca1e45.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/resource/1753250369188_ff224381.png",
    avatar:
      "https://static.haivivi.cn/bubblepal/resource/1753250378564_c742659c.png",
  },
  {
    id: "mock_figurine_16",
    name: "喜枣",
    characterId: "mock_character_10",
    isBuiltin: false,
    figure:
      "https://static.haivivi.cn/bubblepal/fig/68e89e9c9f3018cb9075932b/ma/fig/1766654120178_9729ba1b.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/portal/figure/1760083681185_79005135.jpg",
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/figure/1760083686468_08fa08ef.jpg",
  },
  {
    id: "mock_figurine_17",
    name: "绮露·甜心",
    characterId: "mock_character_12",
    isBuiltin: true,
    figure:
      "https://static.haivivi.cn/bubblepal/fig/68e8bef3a67d766da90aef80/ma/fig/1766653922876_494ec9b3.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/portal/figure/1760083713906_a530a008.jpg",
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/figure/1760083721229_711b9e94.jpg",
  },
  {
    id: "mock_figurine_18",
    name: "兮沄",
    characterId: "mock_character_13",
    isBuiltin: false,
    figure:
      "https://static.haivivi.cn/bubblepal/vc/69081a87f4fe454ebb2e062d/a/1762151221882_b343e096.png",
    cover:
      "https://static.haivivi.cn/bubblepal/vc/69081a87f4fe454ebb2e062d/a/1762151221882_b343e096.png",
    avatar:
      "https://static.haivivi.cn/bubblepal/vc/69081a87f4fe454ebb2e062d/a/1762157545857_a3c2ecee.png",
  },
  {
    id: "mock_figurine_19",
    name: "Vivi",
    characterId: "mock_character_14",
    isBuiltin: true,
    figure:
      "https://static.haivivi.cn/bubblepal/fig/6880b7ca69767b0001c2453b/ma/fig/1762322581821_689acc93.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/resource/1753266589306_9efb730f.png",
    avatar:
      "https://static.haivivi.cn/bubblepal/resource/1753266598053_23b9324b.png",
  },
  {
    id: "mock_figurine_20",
    name: "零零八小茧",
    characterId: "mock_character_15",
    isBuiltin: false,
    figure:
      "https://static.haivivi.cn/bubblepal/fig/688077f069767b0001ad025e/ma/fig/1762322537479_2d737cd1.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/resource/1753249766381_9ab953f1.png",
    avatar:
      "https://static.haivivi.cn/bubblepal/resource/1753250395654_4f307195.png",
  },
  {
    id: "mock_figurine_21",
    name: "Lecoco",
    characterId: "mock_character_19",
    isBuiltin: false,
    figure:
      "https://static.haivivi.cn/bubblepal/fig/6880b7ca69767b0001c2453b/ma/fig/1762322581821_689acc93.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/resource/1753266589306_9efb730f.png",
    avatar:
      "https://static.haivivi.cn/bubblepal/resource/1753266598053_23b9324b.png",
  },
  {
    id: "mock_figurine_22",
    name: "海狸小露比",
    characterId: "mock_character_20",
    isBuiltin: true,
    figure:
      "https://static.haivivi.cn/bubblepal/fig/68e89e9c9f3018cb9075932b/ma/fig/1766654120178_9729ba1b.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/portal/figure/1760083681185_79005135.jpg",
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/figure/1760083686468_08fa08ef.jpg",
  },
  {
    id: "mock_figurine_23",
    name: "Dobbi多比",
    characterId: "mock_character_21",
    isBuiltin: false,
    figure:
      "https://static.haivivi.cn/bubblepal/fig/694cf9a41ada8923d8329b26/ma/fig/1766927089237_d6d0203e.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/fig/694cf9a41ada8923d8329b26/ma/c/1766989227436_a8e031e0.jpg",
    avatar:
      "https://static.haivivi.cn/bubblepal/fig/694cf9a41ada8923d8329b26/ma/a/1766989241714_8aed4ab7.png",
  },
  {
    id: "mock_figurine_24",
    name: "河豚Puff",
    characterId: "mock_character_27",
    isBuiltin: true,
    figure:
      "https://static.haivivi.cn/bubblepal/fig/6880b7ca69767b0001c2453b/ma/fig/1762322581821_689acc93.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/resource/1753266589306_9efb730f.png",
    avatar:
      "https://static.haivivi.cn/bubblepal/resource/1753266598053_23b9324b.png",
  },
  {
    id: "mock_figurine_25",
    name: "奶龙",
    characterId: "mock_character_28",
    isBuiltin: false,
    figure:
      "https://static.haivivi.cn/bubblepal/fig/694cf9a41ada8923d8329b26/ma/fig/1766927089237_d6d0203e.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/fig/694cf9a41ada8923d8329b26/ma/c/1766989227436_a8e031e0.jpg",
    avatar:
      "https://static.haivivi.cn/bubblepal/fig/694cf9a41ada8923d8329b26/ma/a/1766989241714_8aed4ab7.png",
  },
  {
    id: "mock_figurine_26",
    name: "哪吒",
    characterId: "mock_character_30",
    isBuiltin: true,
    figure:
      "https://static.haivivi.cn/bubblepal/portal/resources/1754478539782_91ca1e45.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/resource/1753250369188_ff224381.png",
    avatar:
      "https://static.haivivi.cn/bubblepal/resource/1753250378564_c742659c.png",
  },
  {
    id: "mock_figurine_27",
    name: "冲鸭",
    characterId: "mock_character_32",
    isBuiltin: false,
    figure:
      "https://static.haivivi.cn/bubblepal/fig/6969da41b8bf1f4feacf74f9/ma/fig/1769674426663_75adc647.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/fig/6969da41b8bf1f4feacf74f9/ma/c/1769674716338_26c6891c.png",
    avatar:
      "https://static.haivivi.cn/bubblepal/fig/6969da41b8bf1f4feacf74f9/ma/a/1769674762062_741e9550.png",
  },
  {
    id: "mock_figurine_28",
    name: "好运狮",
    characterId: "mock_character_33",
    isBuiltin: false,
    figure:
      "https://static.haivivi.cn/bubblepal/fig/6969da41b8bf1f4feacf74f9/ma/fig/1769674426663_75adc647.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/fig/6969da41b8bf1f4feacf74f9/ma/c/1769674716338_26c6891c.png",
    avatar:
      "https://static.haivivi.cn/bubblepal/fig/6969da41b8bf1f4feacf74f9/ma/a/1769674762062_741e9550.png",
  },
  {
    id: "mock_figurine_29",
    name: "熊猫胖胖",
    characterId: "mock_character_38",
    isBuiltin: true,
    figure:
      "https://static.haivivi.cn/bubblepal/fig/68e89e9c9f3018cb9075932b/ma/fig/1766654120178_9729ba1b.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/portal/figure/1760083681185_79005135.jpg",
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/figure/1760083686468_08fa08ef.jpg",
  },
  {
    id: "mock_figurine_30",
    name: "冰雪小公主",
    characterId: "mock_character_50",
    isBuiltin: false,
    figure:
      "https://static.haivivi.cn/bubblepal/fig/68e8bef3a67d766da90aef80/ma/fig/1766653922876_494ec9b3.riv",
    cover:
      "https://static.haivivi.cn/bubblepal/portal/figure/1760083713906_a530a008.jpg",
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/figure/1760083721229_711b9e94.jpg",
  },
];
