/**
 * 不良信息反馈 Mock 数据
 *
 * - 固定 ID，支持幂等 upsert
 */

import type { Prisma } from "../../generated/client";

type FeedbackSeed = Prisma.FeedbackCreateManyInput & { id: string };

export const mockFeedbacks: FeedbackSeed[] = [
  {
    id: "mock_feedback_01",
    content:
      "每次点击「消息通知」图标时，App 立即闪退，重启无效，机型：iPhone 14，系统：iOS 17.2。",
    userId: "mock_user_01",
    phone: "13800138001",
    email: "user01@example.com",
    createdAt: new Date(),
  },
  {
    id: "mock_feedback_02",
    content:
      "个人主页一直显示“网络加载失败”，但切换Wi-Fi/5G均无效，其他应用正常。",
    userId: "mock_user_01",
    phone: "13800138001",
    createdAt: new Date(),
  },
  {
    id: "mock_feedback_03",
    content:
      "使用验证码登录时，提示“验证码已发送”，但始终收不到短信，已尝试3个不同手机号。",
    userId: "mock_user_01",
    phone: "13800138001",
    email: "user01@example.com",
    createdAt: new Date(),
  },
  {
    id: "mock_feedback_04",
    content:
      "进入「发现」频道后页面完全空白，下拉刷新无响应，需彻底杀死后台重进才能恢复。",
    userId: "mock_user_01",
    phone: "13800138001",
    createdAt: new Date(),
  },
  {
    id: "mock_feedback_05",
    content: "视频播放至15秒左右必卡顿，缓冲图标持续转动，已清除缓存仍复现。",
    userId: "mock_user_02",
    phone: "13800138002",
    email: "user02@example.com",
    createdAt: new Date(),
  },
  {
    id: "mock_feedback_06",
    content:
      "输入评论内容点击发送后，提示“发布失败”，但同网络下其他账号可正常评论。",
    userId: "mock_user_02",
    phone: "13800138002",
    createdAt: new Date(),
  },
  {
    id: "mock_feedback_07",
    content:
      "搜索关键词“XXX”，仅显示2条结果，但实际该话题下有数百条内容，疑似索引未更新。",
    userId: "mock_user_02",
    phone: "13800138002",
    email: "user02@example.com",
    createdAt: new Date(),
  },
  {
    id: "mock_feedback_08",
    content: "开启跟随系统夜间模式后，输入法区域仍为白底，刺眼且无法手动修正。",
    userId: "mock_user_02",
    phone: "13800138002",
    createdAt: new Date(),
  },
  {
    id: "mock_feedback_09",
    content: "每天同一时间收到3条完全相同的系统推送，点击后无对应内容。",
    userId: "mock_user_03",
    phone: "13800138003",
    email: "user03@example.com",
    createdAt: new Date(),
  },
  {
    id: "mock_feedback_10",
    content:
      "设置中显示缓存仅500MB，但iOS系统设置中显示App占用12GB，疑似缓存统计错误。",
    userId: "mock_user_03",
    phone: "13800138003",
    createdAt: new Date(),
  },
  {
    id: "mock_feedback_11",
    content: "底部「发布」按钮距离手势热区过近，单手操作时频繁误触返回首页。",
    userId: "mock_user_03",
    phone: "13800138003",
    email: "user03@example.com",
    createdAt: new Date(),
  },
  {
    id: "mock_feedback_12",
    content:
      "系统开启“大字体”辅助功能后，App内标题及正文字号无任何变化，对老年用户不友好。",
    userId: "mock_user_01",
    phone: "13800138001",
    createdAt: new Date(),
  },
  {
    id: "mock_feedback_13",
    content: "开屏广告跳过按钮过小且位置不固定，经常点击后直接跳转第三方应用。",
    userId: "mock_user_01",
    phone: "13800138001",
    email: "user01@example.com",
    createdAt: new Date(),
  },
  {
    id: "mock_feedback_14",
    content:
      "每次冷启动App必弹“开启通知权限”弹窗，即使已拒绝5次，建议增加“不再提醒”选项。",
    userId: "mock_user_01",
    phone: "13800138001",
    createdAt: new Date(),
  },
  {
    id: "mock_feedback_15",
    content:
      "二级回复缩进不足，无法清晰分辨哪条是楼中楼回复，视觉上混杂成平铺状态。",
    userId: "mock_user_02",
    phone: "13800138002",
    email: "user02@example.com",
    createdAt: new Date(),
  },
  {
    id: "mock_feedback_16",
    content: "信息流快速滑动时明显掉帧，尤其在加载图片较多的内容时，体感卡顿。",
    userId: "mock_user_02",
    phone: "13800138002",
    createdAt: new Date(),
  },
  {
    id: "mock_feedback_17",
    content: "深色背景下灰色文字与黑色背景对比度不足，户外强光下几乎不可读。",
    userId: "mock_user_02",
    phone: "13800138002",
    email: "user02@example.com",
    createdAt: new Date(),
  },
  {
    id: "mock_feedback_18",
    content: "编辑长内容时切出后台2分钟，返回后草稿自动消失，未存入草稿箱。",
    userId: "mock_user_03",
    phone: "13800138003",
    createdAt: new Date(),
  },
  {
    id: "mock_feedback_19",
    content:
      "误点一次某类内容后，Feed流持续推送高度相似内容长达3天，无兴趣探索空间。",
    userId: "mock_user_03",
    phone: "13800138003",
    email: "user03@example.com",
    createdAt: new Date(),
  },
  {
    id: "mock_feedback_20",
    content:
      "同一人点赞多条内容时，通知中心逐条推送，建议合并为“XX等N人赞了你”。",
    userId: "mock_user_03",
    phone: "13800138003",
    createdAt: new Date(),
  },
  {
    id: "mock_feedback_21",
    content:
      "拉黑用户后，对方仍可查看我的主页并点赞，仅限制评论，建议增加双向屏蔽选项。",
    userId: "mock_user_01",
    phone: "13800138001",
    email: "user01@example.com",
    createdAt: new Date("2026-02-10T00:00:00.000Z"),
  },
  {
    id: "mock_feedback_22",
    content:
      "发布内容修正错别字后，无任何“已编辑”标识，其他用户无法感知内容被修改过。",
    userId: "mock_user_01",
    phone: "13800138001",
    createdAt: new Date("2026-02-10T00:00:00.000Z"),
  },
  {
    id: "mock_feedback_23",
    content:
      "搜索精确账号名称时，置顶结果竟然是低相关度内容，而非精准匹配的用户。",
    userId: "mock_user_01",
    phone: "13800138001",
    email: "user01@example.com",
    createdAt: new Date("2026-02-10T00:00:00.000Z"),
  },
  {
    id: "mock_feedback_24",
    content:
      "关注页并非严格按发布时间排序，经常刷到3天前的旧内容，无法追踪实时动态。",
    userId: "mock_user_02",
    phone: "13800138002",
    createdAt: new Date("2026-02-10T00:00:00.000Z"),
  },
  {
    id: "mock_feedback_25",
    content:
      "申请注销账号需等待7天冷静期，期间登录一次即自动取消申请，体验不透明。",
    userId: "mock_user_02",
    phone: "13800138002",
    email: "user02@example.com",
    createdAt: new Date("2026-02-10T00:00:00.000Z"),
  },
  {
    id: "mock_feedback_26",
    content: "安全中心无法查看当前登录的设备列表，无法主动踢出陌生设备。",
    userId: "mock_user_02",
    phone: "13800138002",
    createdAt: new Date("2026-02-10T00:00:00.000Z"),
  },
  {
    id: "mock_feedback_27",
    content:
      "iPad端开启横屏使用时，评论区右侧出现大面积空白区域，输入框被压缩至左侧窄条内，文字输入需歪头查看。建议适配横屏下左右分栏或居中布局。",
    userId: "mock_user_03",
    phone: "13800138003",
    email: "user03@example.com",
    createdAt: new Date("2026-02-10T00:00:00.000Z"),
  },
  {
    id: "mock_feedback_28",
    content:
      "曾用A手机号实名，现账号为B手机号，无法解绑原身份信息，需注销重来。",
    userId: "mock_user_03",
    phone: "13800138003",
    createdAt: new Date("2026-02-10T00:00:00.000Z"),
  },
  {
    id: "mock_feedback_29",
    content:
      "目前搜索历史只能“全部清除”，无法左滑删除某一条特定记录。用户在办公室借出手机时，无法快速抹除敏感关键词，隐私保护体验较差。建议增加单条删除手势。",
    userId: "mock_user_03",
    phone: "13800138003",
    email: "user03@example.com",
    createdAt: new Date("2026-02-10T00:00:00.000Z"),
  },
  {
    id: "mock_feedback_30",
    content:
      "当前深色模式仅跟随系统时间，无法在App内单独设置“日落后开启”或“固定时段”。夜间阅读时若关闭系统自动深色，App保持白底极刺眼。建议增加App内独立时段开关。",
    userId: "mock_user_01",
    phone: "13800138001",
    createdAt: new Date("2026-02-10T00:00:00.000Z"),
  },
];
