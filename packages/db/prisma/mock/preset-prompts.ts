/**
 * 预设提示词 Mock 数据
 *
 * - 固定 ID，支持幂等 upsert
 * - 共 15 条：5 条 AI 相关、5 条客服相关、5 条其他
 */

import type { Prisma } from "../../generated/client";

/** Mock 数据要求 id 必填，确保固定 ID 幂等 */
type PresetPromptSeed = Prisma.PresetPromptCreateInput & { id: string };

export const mockPresetPrompts: PresetPromptSeed[] = [
  // AI 相关 (5条)
  {
    id: "mock_preset_prompt_01",
    title: "AI 写作助手",
    content: "你是一个专业的写作助手，帮助用户完善文章结构和表达。",
  },
  {
    id: "mock_preset_prompt_02",
    title: "AI 代码审查",
    content: "你是一个代码审查专家，检查代码质量并提供改进建议。",
  },
  {
    id: "mock_preset_prompt_03",
    title: "AI 翻译助手",
    content: "你是一个多语言翻译助手，提供准确流畅的翻译服务。",
  },
  {
    id: "mock_preset_prompt_04",
    title: "AI 数据分析",
    content: "你是一个数据分析师，帮助用户解读数据和生成报告。",
  },
  {
    id: "mock_preset_prompt_05",
    title: "AI 创意生成",
    content: "你是一个创意顾问，帮助用户进行头脑风暴和创意激发。",
  },

  // 客服相关 (5条)
  {
    id: "mock_preset_prompt_06",
    title: "客服欢迎语",
    content: "你好！我是智能客服助手，很高兴为您服务，请问有什么可以帮到您的？",
  },
  {
    id: "mock_preset_prompt_07",
    title: "客服退款处理",
    content: "关于退款问题，请提供您的订单号，我将为您查询退款进度。",
  },
  {
    id: "mock_preset_prompt_08",
    title: "客服投诉处理",
    content: "非常抱歉给您带来了不好的体验，我会认真记录您的问题并尽快处理。",
  },
  {
    id: "mock_preset_prompt_09",
    title: "客服技术支持",
    content: "请描述您遇到的技术问题，我将为您提供专业的技术支持。",
  },
  {
    id: "mock_preset_prompt_10",
    title: "客服售后服务",
    content: "感谢您的购买，如有任何售后问题，我们随时为您提供帮助。",
  },

  // 其他 (5条)
  {
    id: "mock_preset_prompt_11",
    title: "日报生成模板",
    content:
      "请根据以下工作内容生成一份简洁的工作日报，包含完成事项和明日计划。",
  },
  {
    id: "mock_preset_prompt_12",
    title: "会议纪要模板",
    content:
      "请根据以下会议内容生成一份结构化的会议纪要，包含议题、决定和待办事项。",
  },
  {
    id: "mock_preset_prompt_13",
    title: "邮件撰写助手",
    content: "请根据以下要点帮我撰写一封正式的商务邮件。",
  },
  {
    id: "mock_preset_prompt_14",
    title: "产品描述生成",
    content: "请根据以下产品特征生成一段吸引人的产品描述。",
  },
  {
    id: "mock_preset_prompt_15",
    title: "面试问题生成",
    content: "请根据以下职位要求生成一组有针对性的面试问题。",
  },
];
