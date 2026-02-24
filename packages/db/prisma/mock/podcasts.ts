/**
 * 播客 Mock 数据
 *
 * - 固定 ID，支持幂等 upsert
 * - 封面图与角色 mock 同源（docs/character.json 角色 avatar），每条内联
 * - isPublished 按索引做确定性分布（约 2/3 为上架）
 */

import type { Prisma } from "../../generated/client";

/** 构造当天 0 点起的小时:分:秒 Time（Prisma 用 Date 表示 Time，只取时间部分） */
function time(hour: number, minute = 0): Date {
  return new Date(1970, 0, 1, hour, minute, 0);
}

/** Mock 数据要求 id 必填，确保固定 ID 幂等 */
type PodcastSeed = Prisma.PodcastUncheckedCreateInput & { id: string };

const rawPodcasts: Omit<PodcastSeed, "participantCount">[] = [
  {
    id: "mock_podcast_01",
    title: "早安故事会",
    startTime: time(8, 0),
    endTime: time(9, 0),
    description: "每日早晨 8 点，与小朋友一起听故事，开启美好一天。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/698c161f7b297f25db36b501/ma/a/1770800142022_6d255221.png",
    prompt: "你是早安故事会的主持人，用温柔的声音讲述适合儿童的短故事。",
    isPublished: true,
  },
  {
    id: "mock_podcast_02",
    title: "午间音乐盒",
    startTime: time(12, 0),
    endTime: time(13, 0),
    description: "午休时段播放轻音乐与儿歌，放松心情。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/6964c25b865a0d0b2a7f380d/ma/a/1768444618981_0a394c9d.png",
    prompt: "午间音乐盒以舒缓、欢快的儿童音乐为主，适合午休聆听。",
    isPublished: true,
  },
  {
    id: "mock_podcast_03",
    title: "睡前晚安曲",
    startTime: time(20, 0),
    endTime: time(21, 0),
    description: "晚间 8 点档，轻柔故事与摇篮曲，助孩子入眠。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/695f186d4268c1c656070596/ma/a/1767840232239_e7f71ab4.png",
    prompt: "你是晚安节目主持人，用轻柔的语调和舒缓的内容帮助孩子放松入睡。",
    isPublished: true,
  },
  {
    id: "mock_podcast_04",
    title: "周末探险记",
    startTime: time(10, 0),
    endTime: time(11, 30),
    description: "周末上午的互动探险故事，适合亲子共听。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/695b9a954268c1c656c26d00/ma/a/1768543547068_90944198.png",
    prompt: "周末探险记带领小朋友进入奇妙的想象世界，鼓励互动与思考。",
    isPublished: false,
  },
  {
    id: "mock_podcast_05",
    title: "成语小课堂",
    startTime: time(15, 0),
    endTime: time(15, 30),
    description: "每日一则成语故事，轻松学国学。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/695372531ada8923d85ab2db/ma/a/1767090614633_c714a15c.png",
    prompt: "用简单有趣的方式讲解成语故事，适合学龄前及低年级儿童。",
    isPublished: true,
  },
  {
    id: "mock_podcast_06",
    title: "英语启蒙岛",
    startTime: time(9, 0),
    endTime: time(9, 30),
    description: "晨间英语儿歌与简单对话，培养语感。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/694379551ada8923d857e8cb/ma/a/1766718298434_7b1eed3f.png",
    prompt: "以简单英语儿歌和短句为主，营造轻松的英语启蒙氛围。",
    isPublished: true,
  },
  {
    id: "mock_podcast_07",
    title: "科学小问号",
    startTime: time(16, 0),
    endTime: time(16, 30),
    description: "解答小朋友的好奇心，用故事讲科学。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/693b8f011ada8923d891e13a/ma/a/1767927807845_3d2bdd19.png",
    prompt: "用浅显易懂的语言和有趣的故事介绍生活中的科学小知识。",
    isPublished: false,
  },
  {
    id: "mock_podcast_08",
    title: "古诗吟诵",
    startTime: time(7, 30),
    endTime: time(8, 0),
    description: "晨间古诗朗读与简单讲解，传承经典。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/693686a5360c76afdc5e8b38/ma/a/1765339082190_ba662ce2.png",
    prompt: "朗读经典古诗并做简短解读，适合儿童跟读与背诵。",
    isPublished: true,
  },
  {
    id: "mock_podcast_09",
    title: "亲子聊天室",
    startTime: time(19, 0),
    endTime: time(20, 0),
    description: "晚间亲子话题与互动环节，促进沟通。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/6936869e360c76afdc5e89cc/ma/a/1765181186464_18b4355d.png",
    prompt: "围绕亲子沟通、情绪管理、日常趣事等话题，营造温馨的对话氛围。",
    isPublished: true,
  },
  {
    id: "mock_podcast_10",
    title: "节日特别篇",
    startTime: time(14, 0),
    endTime: time(15, 0),
    description: "逢节日推出特别节目，介绍传统与习俗。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/69291e132c7970b3648b3181/ma/a/1764816252489_2deb1488.png",
    prompt: "结合节日主题讲述传统故事、习俗与儿歌，增强文化认同。",
    isPublished: false,
  },
  {
    id: "mock_podcast_11",
    title: "恐龙世界",
    startTime: time(10, 30),
    endTime: time(11, 0),
    description: "走进恐龙时代，认识各种恐龙与史前生物。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/698c161f7b297f25db36b501/ma/a/1770800142022_6d255221.png",
    prompt: "用生动有趣的方式介绍恐龙种类、习性与化石知识，激发探索欲。",
    isPublished: true,
  },
  {
    id: "mock_podcast_12",
    title: "星空小课堂",
    startTime: time(21, 0),
    endTime: time(21, 30),
    description: "睡前认识星座与行星，播下好奇的种子。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/6964c25b865a0d0b2a7f380d/ma/a/1768444618981_0a394c9d.png",
    prompt: "用温柔的语气介绍星星、月亮和简单天文知识，适合睡前聆听。",
    isPublished: true,
  },
  {
    id: "mock_podcast_13",
    title: "动物好朋友",
    startTime: time(9, 30),
    endTime: time(10, 0),
    description: "认识动物习性，培养爱心与观察力。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/695f186d4268c1c656070596/ma/a/1767840232239_e7f71ab4.png",
    prompt: "讲述各种小动物的生活习性、趣事，引导孩子爱护动物。",
    isPublished: true,
  },
  {
    id: "mock_podcast_14",
    title: "谜语猜猜乐",
    startTime: time(17, 0),
    endTime: time(17, 30),
    description: "每日一则小谜语，锻炼思维与联想。",
    prompt: "用轻松的方式出谜语、给提示，鼓励孩子动脑与表达。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/695b9a954268c1c656c26d00/ma/a/1768543547068_90944198.png",
    isPublished: false,
  },
  {
    id: "mock_podcast_15",
    title: "绘本故事屋",
    startTime: time(18, 0),
    endTime: time(18, 30),
    description: "精选绘本朗读与延伸互动，培养阅读兴趣。",
    prompt: "朗读经典绘本并做简短讨论，引导孩子表达感受与想象。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/695372531ada8923d85ab2db/ma/a/1767090614633_c714a15c.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_16",
    title: "小小科学家",
    startTime: time(16, 30),
    endTime: time(17, 0),
    description: "简单小实验与现象解释，动手又动脑。",
    prompt: "介绍安全易做的小实验和生活中的科学现象，激发好奇心。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/694379551ada8923d857e8cb/ma/a/1766718298434_7b1eed3f.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_17",
    title: "历史小故事",
    startTime: time(13, 0),
    endTime: time(13, 30),
    description: "用故事讲历史人物与事件，启蒙历史兴趣。",
    prompt: "用儿童能理解的语言讲述历史小故事，传递智慧与品德。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/693b8f011ada8923d891e13a/ma/a/1767927807845_3d2bdd19.png",
    isPublished: false,
  },
  {
    id: "mock_podcast_18",
    title: "儿歌点点名",
    startTime: time(8, 30),
    endTime: time(9, 0),
    description: "经典儿歌与律动，适合晨间唤醒。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/693686a5360c76afdc5e8b38/ma/a/1765339082190_ba662ce2.png",
    prompt: "播放或教唱经典儿歌，配合简单动作，营造欢快氛围。",
    isPublished: true,
  },
  {
    id: "mock_podcast_19",
    title: "情绪小管家",
    startTime: time(19, 30),
    endTime: time(20, 0),
    description: "认识情绪、表达情绪，学会与情绪做朋友。",
    prompt: "用故事和对话帮助孩子认识喜怒哀乐，学会表达与调节。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/6936869e360c76afdc5e89cc/ma/a/1765181186464_18b4355d.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_20",
    title: "自然观察员",
    startTime: time(7, 0),
    endTime: time(7, 30),
    description: "四季变化、花草树木，发现身边的自然。",
    prompt: "引导孩子观察季节、天气、植物与昆虫，培养观察与描述能力。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/69291e132c7970b3648b3181/ma/a/1764816252489_2deb1488.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_21",
    title: "童话奇遇记",
    startTime: time(20, 30),
    endTime: time(21, 0),
    description: "经典童话与原创短故事，陪伴入眠。",
    prompt: "用舒缓的语调讲述童话或温馨小故事，营造安心入睡的氛围。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/698c161f7b297f25db36b501/ma/a/1770800142022_6d255221.png",
    isPublished: false,
  },
  {
    id: "mock_podcast_22",
    title: "数学趣味多",
    startTime: time(15, 30),
    endTime: time(16, 0),
    description: "数数、比较、简单加减，在游戏中学数学。",
    prompt: "用生活场景和游戏化方式介绍数与运算，避免枯燥说教。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/6964c25b865a0d0b2a7f380d/ma/a/1768444618981_0a394c9d.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_23",
    title: "礼仪小课堂",
    startTime: time(11, 0),
    endTime: time(11, 30),
    description: "礼貌用语、待人接物，做有礼貌的好孩子。",
    prompt: "用情景对话和故事示范礼貌行为，自然融入日常场景。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/695f186d4268c1c656070596/ma/a/1767840232239_e7f71ab4.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_24",
    title: "安全小卫士",
    startTime: time(17, 30),
    endTime: time(18, 0),
    description: "居家、出行、防拐等安全常识，守护成长。",
    prompt: "用故事和情景讲述安全知识，强调规则与求助，不说教不恐吓。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/695b9a954268c1c656c26d00/ma/a/1768543547068_90944198.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_25",
    title: "四季歌",
    startTime: time(14, 30),
    endTime: time(15, 0),
    description: "春夏秋冬的儿歌与短诗，感受时节变化。",
    prompt: "结合当季特点朗读儿歌或短诗，介绍节气与习俗。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/695372531ada8923d85ab2db/ma/a/1767090614633_c714a15c.png",
    isPublished: false,
  },
  {
    id: "mock_podcast_26",
    title: "梦想加油站",
    startTime: time(12, 30),
    endTime: time(13, 0),
    description: "职业启蒙与梦想故事，种下未来的种子。",
    prompt: "用简单有趣的方式介绍不同职业与追梦小故事，鼓励想象与努力。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/694379551ada8923d857e8cb/ma/a/1766718298434_7b1eed3f.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_27",
    title: "友谊小剧场",
    startTime: time(18, 30),
    endTime: time(19, 0),
    description: "关于交朋友、分享与合作的短剧与讨论。",
    prompt: "用情景剧或对话讲述友谊、分享、轮流与道歉，贴近孩子生活。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/693b8f011ada8923d891e13a/ma/a/1767927807845_3d2bdd19.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_28",
    title: "勇气小英雄",
    startTime: time(10, 0),
    endTime: time(10, 30),
    description: "克服害怕、尝试新事物的小故事。",
    prompt: "讲述角色从害怕到勇敢的小故事，传递“试一试”的积极信息。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/693686a5360c76afdc5e8b38/ma/a/1765339082190_ba662ce2.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_29",
    title: "手工小达人",
    startTime: time(15, 0),
    endTime: time(15, 30),
    description: "简单手工步骤与创意启发，动手做一做。",
    prompt: "用清晰步骤介绍简单手工材料与做法，鼓励完成与展示。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/6936869e360c76afdc5e89cc/ma/a/1765181186464_18b4355d.png",
    isPublished: false,
  },
  {
    id: "mock_podcast_30",
    title: "厨房小帮手",
    startTime: time(11, 30),
    endTime: time(12, 0),
    description: "认识食材与简单食育，爱上健康饮食。",
    prompt: "介绍常见食材、营养小知识和简单参与方式，轻松不说教。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/69291e132c7970b3648b3181/ma/a/1764816252489_2deb1488.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_31",
    title: "运动小健将",
    startTime: time(8, 0),
    endTime: time(8, 30),
    description: "晨间律动与运动小知识，活力开启一天。",
    prompt: "带领简单热身、律动或运动小游戏，强调安全与快乐。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/698c161f7b297f25db36b501/ma/a/1770800142022_6d255221.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_32",
    title: "地理小探险",
    startTime: time(16, 0),
    endTime: time(16, 30),
    description: "中国与世界的山川河流、城市国家，开阔眼界。",
    prompt: "用故事和比喻介绍地理常识，激发对世界的好奇。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/6964c25b865a0d0b2a7f380d/ma/a/1768444618981_0a394c9d.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_33",
    title: "艺术小天地",
    startTime: time(14, 0),
    endTime: time(14, 30),
    description: "名画、音乐与色彩，启蒙艺术感受。",
    prompt: "用儿童能懂的语言介绍一幅画、一段音乐或一种颜色，鼓励表达感受。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/695f186d4268c1c656070596/ma/a/1767840232239_e7f71ab4.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_34",
    title: "逻辑小侦探",
    startTime: time(13, 30),
    endTime: time(14, 0),
    description: "简单推理与顺序游戏，锻炼逻辑思维。",
    prompt: "用谜题、排序、找规律等小游戏引导思考，不直接给答案。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/695b9a954268c1c656c26d00/ma/a/1768543547068_90944198.png",
    isPublished: false,
  },
  {
    id: "mock_podcast_35",
    title: "好习惯养成记",
    startTime: time(7, 30),
    endTime: time(8, 0),
    description: "早睡早起、收拾玩具、洗手等习惯，轻松养成。",
    prompt: "用故事和儿歌强化洗手、整理、作息等习惯，正面鼓励为主。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/695372531ada8923d85ab2db/ma/a/1767090614633_c714a15c.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_36",
    title: "恐龙百科",
    startTime: time(17, 0),
    endTime: time(17, 30),
    description: "深入介绍一种恐龙，满足恐龙迷。",
    prompt: "每期聚焦一种恐龙，讲外形、习性、化石发现，语言生动有趣。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/694379551ada8923d857e8cb/ma/a/1766718298434_7b1eed3f.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_37",
    title: "太空漫游",
    startTime: time(20, 0),
    endTime: time(20, 30),
    description: "火箭、宇航员与行星，点燃航天梦。",
    prompt: "用简单比喻介绍太空、火箭、月球等，保持好奇与敬畏。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/693b8f011ada8923d891e13a/ma/a/1767927807845_3d2bdd19.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_38",
    title: "经典寓言",
    startTime: time(18, 0),
    endTime: time(18, 30),
    description: "伊索寓言等经典短篇，寓意浅显易懂。",
    prompt: "朗读寓言并做简短寓意解读，适合亲子讨论。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/693686a5360c76afdc5e8b38/ma/a/1765339082190_ba662ce2.png",
    isPublished: false,
  },
  {
    id: "mock_podcast_39",
    title: "早安儿歌",
    startTime: time(6, 30),
    endTime: time(7, 0),
    description: "轻快儿歌唤醒清晨，适合早起宝宝。",
    prompt: "播放或教唱轻快、正能量的晨间儿歌，节奏明快。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/6936869e360c76afdc5e89cc/ma/a/1765181186464_18b4355d.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_40",
    title: "晚安故事",
    startTime: time(21, 0),
    endTime: time(21, 30),
    description: "短小温馨的睡前故事，助眠不刺激。",
    prompt: "用极轻柔的语速讲述 3～5 分钟小故事，结局平和温馨。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/69291e132c7970b3648b3181/ma/a/1764816252489_2deb1488.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_41",
    title: "周末手工",
    startTime: time(9, 0),
    endTime: time(9, 30),
    description: "周末亲子手工时间，一起完成小作品。",
    prompt: "介绍一种简单手工，步骤清晰，鼓励亲子协作与创意发挥。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/698c161f7b297f25db36b501/ma/a/1770800142022_6d255221.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_42",
    title: "成语接龙",
    startTime: time(15, 30),
    endTime: time(16, 0),
    description: "成语接龙游戏与释义，寓教于乐。",
    prompt: "以接龙形式引出成语，简短释义并举例，适合学龄儿童。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/6964c25b865a0d0b2a7f380d/ma/a/1768444618981_0a394c9d.png",
    isPublished: false,
  },
  {
    id: "mock_podcast_43",
    title: "英语儿歌",
    startTime: time(9, 30),
    endTime: time(10, 0),
    description: "经典英语儿歌跟唱，培养语感与兴趣。",
    prompt: "教唱简单英语儿歌，重复关键词句，配合动作或节奏。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/695f186d4268c1c656070596/ma/a/1767840232239_e7f71ab4.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_44",
    title: "自然百科",
    startTime: time(10, 30),
    endTime: time(11, 0),
    description: "动植物、天气与环保，认识我们的大自然。",
    prompt: "介绍一种动物、植物或自然现象，语言生动、信息准确。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/695b9a954268c1c656c26d00/ma/a/1768543547068_90944198.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_45",
    title: "节日故事",
    startTime: time(14, 0),
    endTime: time(14, 30),
    description: "传统节日由来与习俗，传承文化。",
    prompt: "结合当前或即将到来的节日讲由来、习俗与相关故事。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/695372531ada8923d85ab2db/ma/a/1767090614633_c714a15c.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_46",
    title: "情绪绘本",
    startTime: time(19, 0),
    endTime: time(19, 30),
    description: "以情绪为主题的绘本朗读与讨论。",
    prompt: "朗读情绪类绘本，引导孩子命名情绪、表达感受。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/694379551ada8923d857e8cb/ma/a/1766718298434_7b1eed3f.png",
    isPublished: false,
  },
  {
    id: "mock_podcast_47",
    title: "小小演说家",
    startTime: time(12, 0),
    endTime: time(12, 30),
    description: "短小演讲与表达练习，提升自信。",
    prompt: "提供简单话题或模板，鼓励孩子组织语言、大胆表达。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/693b8f011ada8923d891e13a/ma/a/1767927807845_3d2bdd19.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_48",
    title: "趣味数学",
    startTime: time(16, 30),
    endTime: time(17, 0),
    description: "数感游戏与简单应用题，玩中学数学。",
    prompt: "用游戏、故事或生活场景引入数与运算，避免枯燥练习。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/693686a5360c76afdc5e8b38/ma/a/1765339082190_ba662ce2.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_49",
    title: "世界真奇妙",
    startTime: time(13, 0),
    endTime: time(13, 30),
    description: "世界各地风土人情，拓宽视野。",
    prompt: "每期介绍一个国家或地区的有趣风俗、食物或风景，激发好奇心。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/6936869e360c76afdc5e89cc/ma/a/1765181186464_18b4355d.png",
    isPublished: true,
  },
  {
    id: "mock_podcast_50",
    title: "童话镇",
    startTime: time(20, 30),
    endTime: time(21, 0),
    description: "经典童话新编或续写，保留美好与正义。",
    prompt: "讲述经典童话或温和改编版，语气舒缓，适合睡前。",
    cover:
      "https://static.haivivi.cn/bubblepal/char/69291e132c7970b3648b3181/ma/a/1764816252489_2deb1488.png",
    isPublished: true,
  },
];

export const mockPodcasts: PodcastSeed[] = rawPodcasts.map(
  (podcast, index) => ({
    ...podcast,
    // 参与人数使用稳定分布，保证每次 seed 结果一致
    participantCount: (index % 25) + 1,
  })
);
