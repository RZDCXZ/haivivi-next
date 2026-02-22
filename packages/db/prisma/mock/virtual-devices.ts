/**
 * 记忆体（VirtualDevice）Mock 数据
 *
 * - 固定 ID，支持幂等 upsert
 */

import type { Prisma } from "../../generated/client";

/** Mock 数据要求 id 必填，确保固定 ID 幂等 */
type VirtualDeviceSeed = Prisma.VirtualDeviceCreateManyInput & { id: string };

export const mockVirtualDevices: VirtualDeviceSeed[] = [
  {
    id: "mock_virtual_device_01",
    name: "奥特曼",
    child: {
      name: "乐乐",
      calcAge: 6,
      birthday: "2019-05-18T00:00:00.000Z",
      gender: "MALE",
      relationship: "儿子",
      avatarUrl:
        "https://static.haivivi.cn/bubblepal/portal/resources/1753330033258_81377c79.jpg",
    },
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/resources/1753330033258_81377c79.jpg",
  },
  {
    id: "mock_virtual_device_02",
    name: "阿童木",
    child: {
      name: "小雨",
      calcAge: 5,
      birthday: "2020-03-08T00:00:00.000Z",
      gender: "FEMALE",
      relationship: "女儿",
      avatarUrl:
        "https://static.haivivi.cn/bubblepal/portal/resources/1753330036235_b02a0e82.jpg",
    },
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/resources/1753330036235_b02a0e82.jpg",
  },
  {
    id: "mock_virtual_device_03",
    name: "哆啦A梦",
    child: {
      name: "晨晨",
      calcAge: 7,
      birthday: "2018-11-03T00:00:00.000Z",
      gender: "MALE",
      relationship: "儿子",
      avatarUrl:
        "https://static.haivivi.cn/bubblepal/char/698c161f7b297f25db36b501/ma/a/1770800142022_6d255221.png",
    },
    avatar:
      "https://static.haivivi.cn/bubblepal/char/698c161f7b297f25db36b501/ma/a/1770800142022_6d255221.png",
  },
  {
    id: "mock_virtual_device_04",
    name: "蜡笔小新",
    child: {
      name: "可可",
      calcAge: 4,
      birthday: "2021-01-15T00:00:00.000Z",
      gender: "FEMALE",
      relationship: "女儿",
      avatarUrl:
        "https://static.haivivi.cn/bubblepal/char/6964c25b865a0d0b2a7f380d/ma/a/1768444618981_0a394c9d.png",
    },
    avatar:
      "https://static.haivivi.cn/bubblepal/char/6964c25b865a0d0b2a7f380d/ma/a/1768444618981_0a394c9d.png",
  },
  {
    id: "mock_virtual_device_05",
    name: "黑猫警长",
    child: {
      name: "浩浩",
      calcAge: 8,
      birthday: "2017-07-22T00:00:00.000Z",
      gender: "MALE",
      relationship: "儿子",
      avatarUrl:
        "https://static.haivivi.cn/bubblepal/char/695f186d4268c1c656070596/ma/a/1767840232239_e7f71ab4.png",
    },
    avatar:
      "https://static.haivivi.cn/bubblepal/char/695f186d4268c1c656070596/ma/a/1767840232239_e7f71ab4.png",
  },
  {
    id: "mock_virtual_device_06",
    name: "葫芦娃",
    child: {
      name: "糖糖",
      calcAge: 6,
      birthday: "2019-09-30T00:00:00.000Z",
      gender: "FEMALE",
      relationship: "女儿",
      avatarUrl:
        "https://static.haivivi.cn/bubblepal/char/695b9a954268c1c656c26d00/ma/a/1768543547068_90944198.png",
    },
    avatar:
      "https://static.haivivi.cn/bubblepal/char/695b9a954268c1c656c26d00/ma/a/1768543547068_90944198.png",
  },
  {
    id: "mock_virtual_device_07",
    name: "孙悟空",
    child: {
      name: "安安",
      calcAge: 5,
      birthday: "2020-06-12T00:00:00.000Z",
      gender: "MALE",
      relationship: "儿子",
      avatarUrl:
        "https://static.haivivi.cn/bubblepal/char/695372531ada8923d85ab2db/ma/a/1767090614633_c714a15c.png",
    },
    avatar:
      "https://static.haivivi.cn/bubblepal/char/695372531ada8923d85ab2db/ma/a/1767090614633_c714a15c.png",
  },
  {
    id: "mock_virtual_device_08",
    name: "哪吒",
    child: {
      name: "朵朵",
      calcAge: 7,
      birthday: "2018-02-27T00:00:00.000Z",
      gender: "FEMALE",
      relationship: "女儿",
      avatarUrl:
        "https://static.haivivi.cn/bubblepal/char/694379551ada8923d857e8cb/ma/a/1766718298434_7b1eed3f.png",
    },
    avatar:
      "https://static.haivivi.cn/bubblepal/char/694379551ada8923d857e8cb/ma/a/1766718298434_7b1eed3f.png",
  },
  {
    id: "mock_virtual_device_09",
    name: "皮卡丘",
    child: {
      name: "米粒",
      calcAge: 6,
      birthday: "2019-12-12T00:00:00.000Z",
      gender: "FEMALE",
      relationship: "女儿",
      avatarUrl:
        "https://static.haivivi.cn/bubblepal/portal/resources/1753330033258_81377c79.jpg",
    },
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/resources/1753330033258_81377c79.jpg",
  },
  {
    id: "mock_virtual_device_10",
    name: "海绵宝宝",
    child: {
      name: "阿轩",
      calcAge: 7,
      birthday: "2018-06-09T00:00:00.000Z",
      gender: "MALE",
      relationship: "儿子",
      avatarUrl:
        "https://static.haivivi.cn/bubblepal/portal/resources/1753330036235_b02a0e82.jpg",
    },
    avatar:
      "https://static.haivivi.cn/bubblepal/portal/resources/1753330036235_b02a0e82.jpg",
  },
  {
    id: "mock_virtual_device_11",
    name: "米老鼠",
    child: {
      name: "念念",
      calcAge: 5,
      birthday: "2020-08-21T00:00:00.000Z",
      gender: "FEMALE",
      relationship: "女儿",
      avatarUrl:
        "https://static.haivivi.cn/bubblepal/char/698c161f7b297f25db36b501/ma/a/1770800142022_6d255221.png",
    },
    avatar:
      "https://static.haivivi.cn/bubblepal/char/698c161f7b297f25db36b501/ma/a/1770800142022_6d255221.png",
  },
  {
    id: "mock_virtual_device_12",
    name: "唐老鸭",
    child: {
      name: "子航",
      calcAge: 8,
      birthday: "2017-04-16T00:00:00.000Z",
      gender: "MALE",
      relationship: "儿子",
      avatarUrl:
        "https://static.haivivi.cn/bubblepal/char/6964c25b865a0d0b2a7f380d/ma/a/1768444618981_0a394c9d.png",
    },
    avatar:
      "https://static.haivivi.cn/bubblepal/char/6964c25b865a0d0b2a7f380d/ma/a/1768444618981_0a394c9d.png",
  },
  {
    id: "mock_virtual_device_13",
    name: "喜羊羊",
    child: {
      name: "沐沐",
      calcAge: 4,
      birthday: "2021-10-03T00:00:00.000Z",
      gender: "FEMALE",
      relationship: "女儿",
      avatarUrl:
        "https://static.haivivi.cn/bubblepal/char/695f186d4268c1c656070596/ma/a/1767840232239_e7f71ab4.png",
    },
    avatar:
      "https://static.haivivi.cn/bubblepal/char/695f186d4268c1c656070596/ma/a/1767840232239_e7f71ab4.png",
  },
];
