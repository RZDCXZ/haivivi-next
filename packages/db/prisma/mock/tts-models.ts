/**
 * TTS 模型 Mock 数据
 *
 * - 固定 ID，支持幂等 seed
 * - Voice 通过 ttsModelId 引用本表
 */

import type { Prisma } from "../../generated/client";

/** Mock 数据要求 id 必填，确保固定 ID 幂等 */
type TtsModelSeed = Prisma.TtsModelCreateManyInput & { id: string };

/** 供 voice mock 引用的 TTS 模型 ID */
export const TTS_MODEL_IDS = {
  /** 火山引擎 - 通用 */
  volc_mega: "mock_tts_01",
  /** 火山引擎 - 童声 */
  volc_kid: "mock_tts_02",
  /** MiniMax - 多情感 */
  minimax_mult: "mock_tts_03",
  /** 通用备用 */
  volc_standard: "mock_tts_04",
} as const;

export const mockTtsModels: TtsModelSeed[] = [
  {
    id: TTS_MODEL_IDS.volc_mega,
    name: "火山引擎 Mega",
    vendor: "volcengine",
    driver: "palr",
    parameter: '{"cluster":"volcano_mega","voice":"S_Rs05tVpC"}',
  },
  {
    id: TTS_MODEL_IDS.volc_kid,
    name: "火山引擎 童声",
    vendor: "volcengine",
    driver: "palr",
    parameter: '{"cluster":"volcano_mega","voice":"child_01"}',
  },
  {
    id: TTS_MODEL_IDS.minimax_mult,
    name: "MiniMax 多情感",
    vendor: "minimax",
    driver: "minimax_tts",
    parameter: '{"model_id":"speech-01","voice_id":"presenter"}',
  },
  {
    id: TTS_MODEL_IDS.volc_standard,
    name: "火山引擎 标准",
    vendor: "volcengine",
    driver: "palr",
    parameter: '{"cluster":"volcano_standard","voice":"default"}',
  },
];
