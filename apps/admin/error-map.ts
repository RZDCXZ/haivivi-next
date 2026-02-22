export const errorMap: Record<string, string> = {
  // Prisma 语义码兜底
  NOT_FOUND: "记录不存在，请刷新页面后重试",
  UNIQUE_CONSTRAINT: "记录已存在，请刷新页面后重试",
  INTERNAL_ERROR: "操作失败，请刷新页面后重试",

  // Haivivi 业务错误码
  ALBUM_NOT_FOUND: "专辑不存在",
  AUDIO_TRACK_NOT_FOUND: "音频不存在",
  CAMPAIGN_NOT_FOUND: "活动不存在",
  CHARACTER_NOT_FOUND: "角色不存在",
  CHAT_TOPIC_NOT_FOUND: "聊天话题不存在",
  FEEDBACK_NOT_FOUND: "反馈不存在",
  FIGURINE_NOT_FOUND: "小塑像不存在",
  LEAD_NOT_FOUND: "线索不存在",
  NOTIFICATION_NOT_FOUND: "通知不存在",
  PAGE_NOT_FOUND: "页面不存在",
  PRESET_PROMPT_NOT_FOUND: "预设提示词不存在",
  TAG_NOT_FOUND: "标签不存在",
  WISHLIST_NOT_FOUND: "心愿单不存在",
};
