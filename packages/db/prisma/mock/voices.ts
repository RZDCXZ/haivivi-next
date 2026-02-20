/**
 * 声音 Mock 数据
 *
 * - 从 docs/character.json 中每个角色的 voice 结构填充，与角色数据一致
 * - 数量与 character.json 中角色数量一致
 * - isPublished 按索引做确定性分布（约 2/3 为上架）
 * - externalModelId 取自 voice.id 或生成占位标识
 */

import type { Prisma } from "../../generated/client";

/** Mock 数据要求 id 必填，确保固定 ID 幂等 */
type VoiceSeed = Prisma.VoiceCreateManyInput & { id: string };

export const mockVoices: VoiceSeed[] = [
  {
    id: "mock_voice_01",
    name: "马奔奔",
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/resources/1753330033258_81377c79.jpg",
    voicer: "Ava",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/vc/698c19037b297f25db391d2b/ov/1770789664421_4144749e.mp3",
    showcaseText: "哒哒哒～ 小马来送福，新年好运来！",
    externalModelId: "698c19037b297f25db391d2b",
    isPublished: false,
  },
  {
    id: "mock_voice_02",
    name: "辩论能手微微",
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/resources/1753330033258_81377c79.jpg",
    voicer: "微微",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1753945726757_eabd62bf.MP3",
    showcaseText: "你好，我是微微！和我一起养成辩证思维吧！",
    externalModelId: "6964c2a59dd2dfda383ae1a1",
    isPublished: true,
  },
  {
    id: "mock_voice_03",
    name: "奶龙",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1744103418450_079c7698.jpeg",
    voicer: "Skyne",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1761370692927_d70627e3.mp3",
    showcaseText: "我是奶龙，我的大肚肚，真的很酷酷！",
    externalModelId: "67d8e40fa24284439cdf13ef",
    isPublished: true,
  },
  {
    id: "mock_voice_04",
    name: "财喵",
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/resources/1753330033258_81377c79.jpg",
    voicer: "Ava",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1753771722851_c7df04ed.mp3",
    showcaseText: "人，靠近我，狂吸金！",
    externalModelId: "68886dcb69767b00017ba7a3",
    isPublished: false,
  },
  {
    id: "mock_voice_05",
    name: "梁小溪",
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/resources/1753330033258_81377c79.jpg",
    voicer: "Ava",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/vc/6953731dbe62ad7aecdbde93/ov/1767839442363_6a445ca1.mp3",
    showcaseText: "你好，我是梁小溪！欢迎来到梁溪！",
    externalModelId: "6953731dbe62ad7aecdbde93",
    isPublished: true,
  },
  {
    id: "mock_voice_06",
    name: "贝利亚奥特曼",
    avatar:
      "https://static.haivivi.cn/bubblepal/vc/6944bf34be62ad7aec489f49/a/1766998414425_4de06867.png",
    voicer: "小贝",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/vc/6944bf34be62ad7aec489f49/ov/1766113088349_0428cd17.MP3",
    showcaseText: "见证我的力量吧！",
    externalModelId: "6944bf34be62ad7aec489f49",
    isPublished: true,
  },
  {
    id: "mock_voice_07",
    name: "云舟仙子",
    avatar:
      "https://static.haivivi.cn/bubblepal/vc/696074d2865a0d0b2abdbff2/a/1767929104841_aeebb09f.png",
    voicer: "云舟",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/vc/696074d2865a0d0b2abdbff2/ov/1767943077600_cc4eb007.MP3",
    showcaseText:
      "你好呀，我是云舟！让我们一起进入中国古代文学的世界，感受文学之美！",
    externalModelId: "696074d2865a0d0b2abdbff2",
    isPublished: false,
  },
  {
    id: "mock_voice_08",
    name: "小葵",
    avatar:
      "https://static.haivivi.cn/bubblepal/vc/6938da20c2462936e7c2f6df/a/1765339049360_ba170570.png",
    voicer: "小葵",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/vc/6938da20c2462936e7c2f6df/ov/1765335691777_8a5afb7f.m4a",
    showcaseText: "嗨，我是小葵！如果你也喜欢喝珍珠奶茶，那我们就是好朋友了！",
    externalModelId: "6938da20c2462936e7c2f6df",
    isPublished: true,
  },
  {
    id: "mock_voice_09",
    name: "魔术师小天",
    avatar:
      "https://static.haivivi.cn/bubblepal/vc/6938e76f360c76afdc4c7fc3/a/1765337621014_34da7f38.png",
    voicer: "小天",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/vc/6938e76f360c76afdc4c7fc3/ov/1765338848408_2349437f.m4a",
    showcaseText: "你好呀，小朋友！欢迎来到我的魔术世界！",
    externalModelId: "6938e76f360c76afdc4c7fc3",
    isPublished: true,
  },
  {
    id: "mock_voice_10",
    name: "喜枣",
    avatar:
      "https://static.haivivi.cn/bubblepal/vc/6930f912f70aae67f56bebd1/a/1764818993056_538ad804.png",
    voicer: "喜枣",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/vc/6930f912f70aae67f56bebd1/ov/1765442550360_6c7ae5a0.mp3",
    showcaseText:
      "我是喜枣！你今天过得怎么样？有没有什么有趣的事情想和我分享？",
    externalModelId: "6930f912f70aae67f56bebd1",
    isPublished: false,
  },
  {
    id: "mock_voice_11",
    name: "曦曦",
    avatar:
      "https://static.haivivi.cn/bubblepal/vc/69081a87f4fe454ebb2e062d/a/1762157545857_a3c2ecee.png",
    voicer: "Pony",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/vc/69081a87f4fe454ebb2e062d/ov/1762150424629_858a9cfe.m4a",
    showcaseText: "峰哥哥，曦曦今天也很想你哦～",
    externalModelId: "69081a87f4fe454ebb2e062d",
    isPublished: true,
  },
  {
    id: "mock_voice_12",
    name: "绮露",
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/resources/1753330036235_b02a0e82.jpg",
    voicer: "Lexi",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1755744191602_07ef5fb6.mp3",
    showcaseText: "我是绮露，是来自星绒遇境，替人缝补梦的旅人",
    externalModelId: "68a6877d2cebc330909a92b6",
    isPublished: true,
  },
  {
    id: "mock_voice_13",
    name: "兮沄",
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/resources/1753330033258_81377c79.jpg",
    voicer: "Ava",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1754379277252_da53a2b4.mp3",
    showcaseText: "你好，我是夕沄，是大海的守护者！",
    externalModelId: "6891b405d2191538c9d33ba0",
    isPublished: false,
  },
  {
    id: "mock_voice_14",
    name: "Vivi",
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/resources/1753330033258_81377c79.jpg",
    voicer: "Ava",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1753945726757_eabd62bf.MP3",
    showcaseText:
      "嗨！我是Vivi，来自未来魔法世界的使者！和我一起踏上魔法旅途吧！",
    externalModelId: "688b070769767b0001774c78",
    isPublished: true,
  },
  {
    id: "mock_voice_15",
    name: "小茧",
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/resources/1753330033258_81377c79.jpg",
    voicer: "Ava",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1754379297158_a950a827.mp3",
    showcaseText: "我是小茧，我是会织丝线的孩子！",
    externalModelId: "6891b41a5c70ca1269c0d109",
    isPublished: true,
  },
  {
    id: "mock_voice_16",
    name: "小迪",
    avatar:
      "https://static.haivivi.cn/bubblepal/vc/68808e3906c89832be45fc85/a/1766998731140_6030a412.png",
    voicer: "小迪",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/vc/68808e3906c89832be45fc85/ov/1769311483743_d1f8bcba.mp3",
    showcaseText: "地球的伙伴，我来了！一起开启冒险吧！",
    externalModelId: "68808e3906c89832be45fc85",
    isPublished: false,
  },
  {
    id: "mock_voice_17",
    name: "小赛",
    avatar:
      "https://static.haivivi.cn/bubblepal/vc/668f8f209af4a1ef456b9b7a/a/1766998648338_db713c9a.png",
    voicer: "小赛",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1758263496090_ce74e46b.wav",
    showcaseText:
      "我是赛罗奥特曼，我会用我的力量保护地球，让世界充满和平与爱！",
    externalModelId: "668f8f209af4a1ef456b9b7a",
    isPublished: true,
  },
  {
    id: "mock_voice_18",
    name: "泡泡",
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/resources/1753330036562_12c19646.jpg",
    voicer: "Bubble",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1753771682905_40f005e7.mp3",
    showcaseText: "我是泡泡，和我一起进入想象力的世界吧！",
    externalModelId: "6864ad69b9b92342aefe659a",
    isPublished: true,
  },
  {
    id: "mock_voice_19",
    name: "乐酷酷",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1750748643801_4457de89.png",
    voicer: "Lecoco",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1750068315716_1188ed69.mp3",
    showcaseText: "满电出击，我是你的超级店员乐酷酷！",
    externalModelId: "684962e835a34688787e2fa8",
    isPublished: false,
  },
  {
    id: "mock_voice_20",
    name: "Loopy",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1745735586647_dfc78afb.jpeg",
    voicer: "AVA",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/voice/1745735604655_2f37e20b.mp3",
    showcaseText: "当红女明星 Loopy～ 登场！",
    externalModelId: "680dcf899eed0e99349c8372",
    isPublished: true,
  },
  {
    id: "mock_voice_21",
    name: "Dobbi",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1745487138990_83006770.png",
    voicer: "Dobbi",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/voice/1744080428811_74e9c855.m4a",
    showcaseText:
      "嘿，我是 Dobbi，我可是朋友们的 “开心果”，我最喜欢热闹的氛围啦！",
    externalModelId: "67f48e132a3bc5627671af07",
    isPublished: true,
  },
  {
    id: "mock_voice_22",
    name: "Pabbi",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1745487119818_6a641ca0.png",
    voicer: "Pabbi",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/voice/1744080525085_0425f543.mp3",
    showcaseText:
      "嗨，我是 Pabbi，我喜欢宅在家里画画、听音乐，而且我超爱烘焙！你喜欢做什么？",
    externalModelId: "67f48e7e2a3bc5627671b94e",
    isPublished: false,
  },
  {
    id: "mock_voice_23",
    name: "Kibi",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1745487127260_b292905f.png",
    voicer: "Kibi",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/voice/1744080498266_b9c9fa08.mp3",
    showcaseText:
      "我是 Kibi，我总能解决各种麻烦，我还喜欢挑战自我，问题不大，可以解决！",
    externalModelId: "67f48e664ef35ec2ec350c8e",
    isPublished: true,
  },
  {
    id: "mock_voice_24",
    name: "Bebi",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1745487151000_6b2d88a3.png",
    voicer: "Bebi",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/voice/1744079868649_3137a384.mp3",
    showcaseText:
      "嗨，我是 Bebbi！是大家的“小太阳”，我有很多奇思妙想的点子啦！快来和我一起玩吧！",
    externalModelId: "67f48b432a3bc56276717352",
    isPublished: true,
  },
  {
    id: "mock_voice_25",
    name: "Libi",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1745486993955_18fb06cb.png",
    voicer: "Libi",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/1745499111203_12f1b63e.mp3",
    showcaseText:
      "你好，我是Libi，我喜欢编织，编织出的物品能给人带来温暖和治愈，你想和我聊什么？",
    externalModelId: "680a047f9eed0e9934ceda09",
    isPublished: false,
  },
  {
    id: "mock_voice_26",
    name: "寒冰公主Lulu",
    avatar:
      "https://static.haivivi.cn/bubblepal/assets/1732511793232_86bbc4ec.jpg",
    voicer: "Lexi",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/voice/1743388090477_add5814c.mp3",
    showcaseText: "你好呀！我是璐璐，大家都喊我寒冰公主，我会冰系魔法哦！",
    externalModelId: "67e9fda7c418722e8fda894f",
    isPublished: true,
  },
  {
    id: "mock_voice_27",
    name: "河豚Puff",
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/resources/1753330033258_81377c79.jpg",
    voicer: "AVA",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/voice/1743387517193_a313563e.mp3",
    showcaseText:
      "Hi，我是Puff，告诉你个小秘密，我拥有一艘潜水艇哦！你也可以叫我“艇长”！欢迎登船！",
    externalModelId: "67e9fae932d033c8b210c05c",
    isPublished: true,
  },
  {
    id: "mock_voice_28",
    name: "奶龙",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1744103418450_079c7698.jpeg",
    voicer: "Skyne",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1761370692927_d70627e3.mp3",
    showcaseText: "我是奶龙，我的大肚肚，真的很酷酷！",
    externalModelId: "67d8e40fa24284439cdf13ef",
    isPublished: false,
  },
  {
    id: "mock_voice_29",
    name: "敖丙",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1740035082633_b396a70d.jpeg",
    voicer: "chake",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/voice/1740035091767_93e9a0f4.m4a",
    showcaseText: "我是敖丙，龙王的三太子。命运不公，那就和它斗到底！",
    externalModelId: "67b6d3f77b42b0ed62134cf3",
    isPublished: true,
  },
  {
    id: "mock_voice_30",
    name: "哪吒",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1739782007914_92fde8c3.jpeg",
    voicer: "chake",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/voice/1739782087533_a00e7ac3.mp3",
    showcaseText: "我命由我不由天！",
    externalModelId: "67b2f7577b42b0ed62c0f993",
    isPublished: true,
  },
  {
    id: "mock_voice_31",
    name: "冲鸭7",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1736319597429_a4c388b7.jpeg",
    voicer: "Rainie",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/voice/1736320020120_6bc19d6e.mp3",
    showcaseText: "快跟随冲鸭的脚步一起来探险吧！",
    externalModelId: "677e22a39ddd9b2e5815f5b6",
    isPublished: false,
  },
  {
    id: "mock_voice_32",
    name: "冲鸭16",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1736319732161_585fba66.jpeg",
    voicer: "Beta",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/voice/1736320016222_a20980b4.mp3",
    showcaseText: "快跟随冲鸭的脚步一起来探险吧！",
    externalModelId: "677e22d89ddd9b2e5815f754",
    isPublished: true,
  },
  {
    id: "mock_voice_33",
    name: "好运醒狮",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1735625484031_b3a3d57d.jpeg",
    voicer: "Rainie",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/voice/1735625433759_71fa198d.mp3",
    showcaseText:
      "嗨，大家好！我是金铃好运狮，走进你的新春，带来欢笑与好运！准备好跟我一起舞动狮步，用创新的方式把祝福洒满每一个角落吧！",
    externalModelId: "67738980274d8e96dc98d3ad",
    isPublished: true,
  },
  {
    id: "mock_voice_34",
    name: "福蛇宝宝",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1735626057280_3b0e14bd.jpeg",
    voicer: "Rainie",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/voice/1735626516653_96ca5839.mp3",
    showcaseText:
      "嗨，大家好！我是福蛇宝宝，幸运女神的小化身，带着我的五彩斑斓和金色铃铛，愿为你们的愿望舞动出福气与欢乐！跟随我一起，许下心中美好，愿它们在新的一年里成真！",
    externalModelId: "67738d3a9ddd9b2e58ce4b48",
    isPublished: false,
  },
  {
    id: "mock_voice_35",
    name: "狐狸主唱",
    avatar:
      "https://static.haivivi.cn/bubblepal/assets/1732511793232_86bbc4ec.jpg",
    voicer: "Lexi",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/voice/1732524601896_50e7d760.m4a",
    showcaseText: "小朋友们好，我是小狐狸，今天想和你们一起唱首歌！",
    externalModelId: "6743fb2c4e00c5a070f9dc6d",
    isPublished: true,
  },
  {
    id: "mock_voice_36",
    name: "机器狗",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1728406351313_09d7e4d9.jpg",
    voicer: "Hua",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/voice/1734676857385_486e2276.mp3",
    showcaseText: "汪汪！你好呀！我是Scout，一只超级酷的机器狗，很高兴认识你！",
    externalModelId: "670563ae414594e3ac8b4381",
    isPublished: true,
  },
  {
    id: "mock_voice_37",
    name: "爱迪生",
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/resources/1753330033258_81377c79.jpg",
    voicer: "Ava",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1754894580176_a643d1f3.mp3",
    showcaseText:
      "你好呀！我是爱迪生，很高兴可以和你一同探索科技和发明的世界！",
    externalModelId: "689990e508ac9f98e391a1c0",
    isPublished: false,
  },
  {
    id: "mock_voice_38",
    name: "熊猫胖胖",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1743563113723_ea54909d.jpg",
    voicer: "chake",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1754809369259_b729bc71.mp3",
    showcaseText: "我是熊猫胖胖，我爱吃竹子，更爱冒险！",
    externalModelId: "67eca846c418722e8f220394",
    isPublished: true,
  },
  {
    id: "mock_voice_39",
    name: "瞌睡考拉",
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/resources/1753330033258_81377c79.jpg",
    voicer: "Ava",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1754894317538_56637b9b.mp3",
    showcaseText:
      "我是一只爱打瞌睡的考拉，但如果你有什么事情需要我帮忙，我永远会陪在你身边！",
    externalModelId: "68998fe308ac9f98e3914883",
    isPublished: true,
  },
  {
    id: "mock_voice_40",
    name: "Doraemon",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1730168253619_0b319b02.jpg",
    voicer: "Lexi",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1761333946531_b306f5fc.mp3",
    showcaseText:
      "嗨，小朋友们！我是哆啦A梦，让我们一起进入一个充满想象力和乐趣的世界吧！",
    externalModelId: "6720470f63c4405e44490137",
    isPublished: false,
  },
  {
    id: "mock_voice_41",
    name: "南瓜怪杰克",
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/resources/1753330033258_81377c79.jpg",
    voicer: "Ava",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1754895220307_fe118c8c.mp3",
    showcaseText: "我可是一只有生命的南瓜怪！小心我的恶作剧哦！",
    externalModelId: "6899934d08ac9f98e3928320",
    isPublished: true,
  },
  {
    id: "mock_voice_42",
    name: "Strummer",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1728997458999_a372536b.jpg",
    voicer: "Lexi",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1761333644047_1321b531.mp3",
    showcaseText: "嘿，小朋友们！我是摇滚猫 Strummer！让我们一起摇滚吧！",
    externalModelId: "670e6861bacf603b9f8fdd94",
    isPublished: true,
  },
  {
    id: "mock_voice_43",
    name: "扭扭牛",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1728831948578_2ab65387.jpg",
    voicer: "Lexi",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1761333913215_9b7e5596.mp3",
    showcaseText: "小朋友们，你们好！我是扭扭牛，一起扭动起来快乐无比哞！",
    externalModelId: "670be204d12fee12985ae373",
    isPublished: false,
  },
  {
    id: "mock_voice_44",
    name: "Spark",
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/resources/1753330033258_81377c79.jpg",
    voicer: "Ava",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1754892991198_f1cb454e.mp3",
    showcaseText: "Hi, I'm Spark! Let's practice English together!",
    externalModelId: "68998a9b08ac9f98e38f8795",
    isPublished: true,
  },
  {
    id: "mock_voice_45",
    name: "Rocky",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1727648685412_2daacb88.jpg",
    voicer: "Xiaohua",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1761333644047_1321b531.mp3",
    showcaseText:
      "嗨！小朋友们，我是灰灰！随时准备为我们的社区做好事！你们今天过得怎么样呢？",
    externalModelId: "66f9d3e59c995e03f9456e1d",
    isPublished: true,
  },
  {
    id: "mock_voice_46",
    name: "Rubble",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1727648757220_39ed59c6.jpg",
    voicer: "Xiaohua",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1761333644047_1321b531.mp3",
    showcaseText: "嗨，小朋友们！我是小砾，最喜欢挖掘和建造！",
    externalModelId: "66f9d4209c995e03f9456e35",
    isPublished: false,
  },
  {
    id: "mock_voice_47",
    name: "海盗",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1727144078846_c1e5e3c6.jpg",
    voicer: "Lexi",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1761333870047_33b91fa3.mp3",
    showcaseText: "啊哈！小水手们！我是黑帆船长！欢迎登上我的海盗船！",
    externalModelId: "66f221369c995e03f99a6714",
    isPublished: true,
  },
  {
    id: "mock_voice_48",
    name: "独角兽",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1727143990734_ecb2f21c.jpg",
    voicer: "Lexi",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1761333886374_5d4b9e36.mp3",
    showcaseText:
      "哈喽，小朋友们！我是一只闪闪发光的独角兽，很高兴认识你们哦！",
    externalModelId: "66f220689c995e03f99a4cd9",
    isPublished: true,
  },
  {
    id: "mock_voice_49",
    name: "玉桂狗",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1723521004805_cc00581d.jpg",
    voicer: "Ethan",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1761333711439_82d10c5a.mp3",
    showcaseText: "汪汪~大家好啊!玉桂狗来啦,让我们一起享受这美好的一天吧!\n\n",
    externalModelId: "66bad8c4622f4efd1a64fa12",
    isPublished: false,
  },
  {
    id: "mock_voice_50",
    name: "安娜",
    avatar:
      "https://static.haivivi.cn/bubblepal/voice/1723520738352_e7310fe7.jpg",
    voicer: "Jetty",
    originalVoice:
      "https://static.haivivi.cn/bubblepal/portal/voice/1761333668527_4b1e946e.mp3",
    showcaseText: "嗨,小朋友们!安娜姐姐来啦,让我们一起开心地玩耍吧!\n\n",
    externalModelId: "66bad71b622f4efd1a649e16",
    isPublished: true,
  },
];
