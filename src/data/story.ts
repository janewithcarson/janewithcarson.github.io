import { SpeakerId } from "@/components/Characters";
import { BgmMood } from "@/lib/audio";

export interface ChoiceOption {
  label: string;
  nextId: string;
  reply?: {
    speaker: SpeakerId;
    speakerName: string;
    mood?: string;
    text: string;
  };
}

export interface PuzzleConfig {
  id: string;
  kind: "text" | "dial" | "constellation" | "clock" | "choice-quiz";
  title: string;
  bookLocation: string;
  prompt: string;
  answers?: string[]; // accepted normalized answers
  placeholder?: string;
  hints: string[];
  clueUnlocked: {
    id: string;
    title: string;
    detail: string;
  };
  nextId: string;
}

export interface StoryNode {
  id: string;
  act: number; // 0..5
  altitudeLabel: string;
  mood: BgmMood;
  speaker: SpeakerId;
  speakerName: string;
  portraitMood?: "happy" | "worried" | "excited" | "playful" | "smug" | "surprised";
  text: string;
  subtext?: string;
  nextId?: string;
  choices?: ChoiceOption[];
  puzzle?: PuzzleConfig;
  isFinale?: boolean;
}

export const STORY_NODES: Record<string, StoryNode> = {
  // ================= ACT 0: PROLOGUE =================
  p0_1: {
    id: "p0_1",
    act: 0,
    altitudeLabel: "倒悬穹顶 · 星夜入口",
    mood: "stella",
    speaker: "stella",
    speakerName: "星黛露 StellaLou",
    portraitMood: "excited",
    text: "嗨祝祝，这场冒险要花10-20分钟哦，带上你的耳机我们出发吧~",
    subtext: "紫色耳朵轻轻晃了晃，周围落下了细碎的星尘光点。",
    nextId: "p0_2",
  },
  p0_2: {
    id: "p0_2",
    act: 0,
    altitudeLabel: "倒悬穹顶 · 星夜入口",
    mood: "stella",
    speaker: "stella",
    speakerName: "星黛露 StellaLou",
    portraitMood: "worried",
    text: "其实今天把你叫来，是因为出了一件大事……就在刚才合朔夜的钟声敲响时，K 被一只粉红色的大尾巴小狐狸“绑架”走了！",
    nextId: "p0_3",
  },
  p0_3: {
    id: "p0_3",
    act: 0,
    altitudeLabel: "倒悬穹顶 · 星夜入口",
    mood: "mystery",
    speaker: "linabell",
    speakerName: "玲娜贝儿的留信",
    portraitMood: "smug",
    text: "「致亲爱的侦探小姐 Z：我把 K 带去云海尽头的天文台喝花茶啦！想救他回去的话，就用你手边那本《看山的人》当线索地图，一路解开我留下的五道星盘锁吧～哼哼！」",
    nextId: "p0_4",
  },
  p0_4: {
    id: "p0_4",
    act: 0,
    altitudeLabel: "倒悬穹顶 · 测绘局前",
    mood: "stella",
    speaker: "stella",
    speakerName: "星黛露 StellaLou",
    portraitMood: "happy",
    text: "别担心祝祝！玲娜贝儿虽然最爱出谜题捉弄人，但她留下的每把锁，答案都藏在你手里的《看山的人》里。准备好了吗？",
    choices: [
      {
        label: "嗯！我拿到书了，这就去救 K",
        nextId: "a1_1",
        reply: {
          speaker: "stella",
          speakerName: "星黛露 StellaLou",
          mood: "excited",
          text: "太好啦！我也会一直陪着你，遇到卡住的地方就点右上角的“提示”问我哦~",
        },
      },
      {
        label: "玲娜贝儿为什么要绑架 K 呀？",
        nextId: "a1_1",
        reply: {
          speaker: "stella",
          speakerName: "星黛露 StellaLou",
          mood: "happy",
          text: "悄悄告诉你，我看见她和 K 在书页后面嘀嘀咕咕了好久呢……说不定终点还藏着 K 给你的惊喜！",
        },
      },
    ],
  },

  // ================= ACT 1: DUST JACKET FLAP =================
  a1_1: {
    id: "a1_1",
    act: 1,
    altitudeLabel: "第一站 · 倒悬城垣边缘",
    mood: "stella",
    speaker: "narrator",
    speakerName: "旁白",
    text: "你们沿着倒悬城邦的玻璃栈道来到云海边缘。脚下是上下颠倒的天空，无垠的碧蓝雾海正缓缓翻涌，雾海深处隐约矗立着一座令时间停驻的巨峰。",
    nextId: "a1_2",
  },
  a1_2: {
    id: "a1_2",
    act: 1,
    altitudeLabel: "第一站 · 倒悬城垣边缘",
    mood: "stella",
    speaker: "stella",
    speakerName: "星黛露 StellaLou",
    portraitMood: "worried",
    text: "看！通往山脚栈道的雾门亮起了一道微光结界。想要激活传送坐标，我们得先念出那座“向时间下游生长的巨峰”的真名！",
    nextId: "a1_puzzle",
  },
  a1_puzzle: {
    id: "a1_puzzle",
    act: 1,
    altitudeLabel: "第一站 · 书衣结界",
    mood: "stella",
    speaker: "stella",
    speakerName: "星黛露的线索指引",
    portraitMood: "happy",
    text: "请翻开《看山的人》护封的「前勒口（右侧折进去的“内容简介”）」，第一段最后提到的那座巨峰叫什么名字？",
    puzzle: {
      id: "puzzle_mountain_name",
      kind: "text",
      title: "谜题一 · 雾海巨峰之名",
      bookLocation: "线索位置：护封前勒口「内容简介」第一段末尾",
      prompt: "输入这座向时间下游生长的巨峰名称（三个字）：",
      answers: ["白昼山"],
      placeholder: "请输入三个字的山名…",
      hints: [
        "翻开封面右侧折进去的「前勒口」，找到竖排「内容简介」最右边的第一段文字。",
        "“矗立着一座向着时间下游生长的巨峰——『□□□』。”",
        "答案就是：白昼山。",
      ],
      clueUnlocked: {
        id: "clue_1",
        title: "坐标一：白昼山",
        detail: "在倒悬穹顶下方碧蓝雾海深处，越靠近峰顶时间流速越慢。",
      },
      nextId: "a1_clear",
    },
  },
  a1_clear: {
    id: "a1_clear",
    act: 1,
    altitudeLabel: "第一站 · 雾门开启",
    mood: "stella",
    speaker: "stella",
    speakerName: "星黛露 StellaLou",
    portraitMood: "excited",
    text: "嗡——青蓝色的雾门散开了！果然是“白昼山”。听说在这座山里，越靠近峰顶，时间流逝得越慢，山下过去百年，山上不过一瞬呢。",
    nextId: "a2_1",
  },

  // ================= ACT 2: CIP & ISBN LOCK =================
  a2_1: {
    id: "a2_1",
    act: 2,
    altitudeLabel: "第二站 · 风索栈道闸门",
    mood: "mystery",
    speaker: "narrator",
    speakerName: "旁白",
    text: "穿过雾门后，一条横跨云海裂隙的高空风索出现在眼前。风索的绞盘被一只四位数字的黄铜星盘锁牢牢锁住，锁扣上还挂着一张粉色的狐狸贴纸。",
    nextId: "a2_2",
  },
  a2_2: {
    id: "a2_2",
    act: 2,
    altitudeLabel: "第二站 · 风索栈道闸门",
    mood: "mystery",
    speaker: "linabell",
    speakerName: "玲娜贝儿的留声",
    portraitMood: "playful",
    text: "「哼哼，这可难不倒聪明的小侦探吧？密码就藏在书号和版本核字的正中央！把它拨出来，风索才会为你放行哦～」",
    nextId: "a2_3",
  },
  a2_3: {
    id: "a2_3",
    act: 2,
    altitudeLabel: "第二站 · 风索栈道闸门",
    mood: "mystery",
    speaker: "stella",
    speakerName: "星黛露 StellaLou",
    portraitMood: "happy",
    text: "祝祝你看！在《看山的人》封底左下角条形码上（或者第 4 页版权页的 CIP 核字编号里），是不是都出现了同一组四位数字？",
    nextId: "a2_puzzle",
  },
  a2_puzzle: {
    id: "a2_puzzle",
    act: 2,
    altitudeLabel: "第二站 · 黄铜数字拨盘",
    mood: "mystery",
    speaker: "stella",
    speakerName: "星黛露的线索指引",
    portraitMood: "happy",
    text: "观察封底书号 `978-7-5502-□□□□-7` 里的四位数字（也藏在第 4 页 CIP 核字 `第0□□□□2号` 中间），转动拨盘解锁风索！",
    puzzle: {
      id: "puzzle_isbn_dial",
      kind: "dial",
      title: "谜题二 · 星历四位密码锁",
      bookLocation: "线索位置：封底条形码 ISBN 或 p.4 版权页",
      prompt: "拨动四个黄铜数字轮，拼出 978-7-5502-[????]-7 中的四位密码：",
      answers: ["8419"],
      hints: [
        "看封底左下角的条形码上方：ISBN 978-7-5502-□□□□-7。",
        "第 4 页版权页的核字也是 (2026)第0□□□□2号，中间四位完全相同！",
        "四位密码是：8 - 4 - 1 - 9。",
      ],
      clueUnlocked: {
        id: "clue_2",
        title: "坐标二：星历密码 8419",
        detail: "开启了通往白昼山腰的合朔夜风索栈道。",
      },
      nextId: "a2_clear",
    },
  },
  a2_clear: {
    id: "a2_clear",
    act: 2,
    altitudeLabel: "第二站 · 云海渡越",
    mood: "mountain",
    speaker: "narrator",
    speakerName: "旁白",
    text: "咔哒一声清脆的机括回响，黄铜锁打开了！风索缆车缓缓滑入苍青色的雾海。抬头望去，倒悬城邦的灯火突然开始加速闪烁，就像快进的电影一样，几个呼吸间竟已流转了数个春夏。",
    nextId: "a3_1",
  },

  // ================= ACT 3: HALF-TITLE & CONSTELLATION =================
  a3_1: {
    id: "a3_1",
    act: 3,
    altitudeLabel: "第三站 · 静止雪线",
    mood: "mountain",
    speaker: "stella",
    speakerName: "星黛露 StellaLou",
    portraitMood: "worried",
    text: "哇……雪花竟然全都停在半空中没有落下来！我们已经走进「静止雪线」了。但前方的星图罗盘熄灭了，没有星光指引的话，会迷失在时间缝隙里的。",
    nextId: "a3_2",
  },
  a3_2: {
    id: "a3_2",
    act: 3,
    altitudeLabel: "第三站 · 静止雪线",
    mood: "mountain",
    speaker: "stella",
    speakerName: "星黛露 StellaLou",
    portraitMood: "happy",
    text: "等等，K 出发前在书的第一页（简扉）用最温柔的英文连笔艺术字写了一句暗号！快翻开第 1 页看看，那句 `To my love, ____` 末尾的名字是什么？",
    nextId: "a3_puzzle_text",
  },
  a3_puzzle_text: {
    id: "a3_puzzle_text",
    act: 3,
    altitudeLabel: "第三站 · 简扉暗号",
    mood: "mountain",
    speaker: "stella",
    speakerName: "星黛露的线索指引",
    portraitMood: "happy",
    text: "翻到书内第 1 页（简扉），把连笔英文落款中的名字填进星盘唤醒词里吧：",
    puzzle: {
      id: "puzzle_jane_name",
      kind: "text",
      title: "谜题三（上）· 简扉的连笔暗号",
      bookLocation: "线索位置：书内第 1 页（简扉）英文艺术字",
      prompt: "To my love, ________ （输入那个英文名字）：",
      answers: ["jane"],
      placeholder: "输入四个英文字母…",
      hints: [
        "翻开护封后第一张白纸（简扉），中央偏上有行英文连笔字。",
        "写着：To my love, j _ _ e。",
        "就是你的英文名字：jane（大小写均可）。",
      ],
      clueUnlocked: {
        id: "clue_3a",
        title: "信物三：To my love, jane",
        detail: "简扉连笔字唤醒了静止雪线上的星图投影。",
      },
      nextId: "a3_3",
    },
  },
  a3_3: {
    id: "a3_3",
    act: 3,
    altitudeLabel: "第三站 · 星座校准",
    mood: "mountain",
    speaker: "stella",
    speakerName: "星黛露 StellaLou",
    portraitMood: "excited",
    text: "雪线上的天幕突然亮起来了！但是星星还散落在雾里，祝祝，请依次从左到右点亮这 5 颗星星，把「仙后座星轨」连接成通往峰顶天文台的桥梁吧！",
    nextId: "a3_puzzle_stars",
  },
  a3_puzzle_stars: {
    id: "a3_puzzle_stars",
    act: 3,
    altitudeLabel: "第三站 · 星座连线",
    mood: "mountain",
    speaker: "stella",
    speakerName: "星黛露 StellaLou",
    portraitMood: "happy",
    text: "按顺序点击 ① → ② → ③ → ④ → ⑤ 五颗星辰，聆听耳机里的星音共鸣：",
    puzzle: {
      id: "puzzle_constellation",
      kind: "constellation",
      title: "谜题三（下）· 点亮属于祝祝的星轨",
      bookLocation: "互动校准：按编号 1 → 5 依次连接五颗星",
      prompt: "从左向右依次点击 1 号到 5 号星辰，连成通向永昼峰顶的星桥：",
      hints: [
        "每颗星旁边都有小小的编号，按照 1 → 2 → 3 → 4 → 5 的顺序轻轻点亮。",
        "连线时耳机里还会响起清脆的星辰音阶哦~",
        "依次点完 1、2、3、4、5 即可完成校准。",
      ],
      clueUnlocked: {
        id: "clue_3b",
        title: "星轨校准完成",
        detail: "五颗星辰在静止的初雪上方连成光桥，直指白昼山峰顶。",
      },
      nextId: "a4_1",
    },
  },

  // ================= ACT 4: LINABELL APPEARS =================
  a4_1: {
    id: "a4_1",
    act: 4,
    altitudeLabel: "第四站 · 天文台石阶",
    mood: "mystery",
    speaker: "linabell",
    speakerName: "玲娜贝儿 LinaBell",
    portraitMood: "smug",
    text: "呀吼——！没想到你们竟然真的走过静止雪线了！看来这本《看山的人》没有白准备呢，小侦探祝祝~",
    nextId: "a4_2",
  },
  a4_2: {
    id: "a4_2",
    act: 4,
    altitudeLabel: "第四站 · 天文台石阶",
    mood: "mystery",
    speaker: "linabell",
    speakerName: "玲娜贝儿 LinaBell",
    portraitMood: "playful",
    text: "K 就在后面那座半倾圮的玻璃天文台里哦。不过想让我交出钥匙，你还得通过本侦探的「两道终极书本抽查」！",
    choices: [
      {
        label: "放马过来！我已经把书翻透了",
        nextId: "a4_3",
        reply: {
          speaker: "linabell",
          speakerName: "玲娜贝儿 LinaBell",
          mood: "playful",
          text: "很有气势嘛！那第一题来喽——",
        },
      },
      {
        label: "快把 K 还给我啦小狐狸",
        nextId: "a4_3",
        reply: {
          speaker: "linabell",
          speakerName: "玲娜贝儿 LinaBell",
          mood: "smug",
          text: "急什么急什么，答对这两道题，他马上连人带惊喜一起归你~",
        },
      },
    ],
  },
  a4_3: {
    id: "a4_3",
    act: 4,
    altitudeLabel: "第四站 · 玲娜贝儿的提问 (1/2)",
    mood: "mystery",
    speaker: "linabell",
    speakerName: "玲娜贝儿 LinaBell",
    portraitMood: "playful",
    text: "听好了！在封面左下角，以及书脊下方、版权页上，都有一位把这整本书“翻译”给你的神秘译者。他叫什么名字？",
    nextId: "a4_puzzle_translator",
  },
  a4_puzzle_translator: {
    id: "a4_puzzle_translator",
    act: 4,
    altitudeLabel: "第四站 · 玲娜贝儿的提问 (1/2)",
    mood: "mystery",
    speaker: "linabell",
    speakerName: "玲娜贝儿的考验",
    portraitMood: "smug",
    text: "在《看山的人》封面左下角或第 3 页主书名页里找找，“〔日〕紺野 嘉存 著”后面跟着的译者是谁？",
    puzzle: {
      id: "puzzle_translator",
      kind: "text",
      title: "谜题四（上）· 神秘译者之名",
      bookLocation: "线索位置：封面左下角 / 书脊 / p.3 主书名页",
      prompt: "输入本书的译者姓名（三个字）：",
      answers: ["隽吉安"],
      placeholder: "请输入三个字的译者名…",
      hints: [
        "看看封面左下角的小字，或者书脊靠下位置：〔日〕紺野 嘉存 著　□□□ 译。",
        "第一个字念 juàn，是一位很温柔的藏名谐音哦。",
        "答案是：隽吉安。",
      ],
      clueUnlocked: {
        id: "clue_4a",
        title: "线索四：译者隽吉安",
        detail: "“其实整本书的字里行间，都是他亲手译给你的心意。”",
      },
      nextId: "a4_4",
    },
  },
  a4_4: {
    id: "a4_4",
    act: 4,
    altitudeLabel: "第四站 · 玲娜贝儿的提问 (2/2)",
    mood: "mystery",
    speaker: "linabell",
    speakerName: "玲娜贝儿 LinaBell",
    portraitMood: "surprised",
    text: "唔……居然真的一眼就答对了！好吧，那最后一扇天文台大门的「黄铜星盘指针」，究竟要调到几点的刻度，男主才能越过雪线见到守望的人呢？",
    nextId: "a4_puzzle_clock",
  },
  a4_puzzle_clock: {
    id: "a4_puzzle_clock",
    act: 4,
    altitudeLabel: "第四站 · 黄铜星盘校准",
    mood: "mystery",
    speaker: "stella",
    speakerName: "星黛露的提示",
    portraitMood: "happy",
    text: "祝祝，看封底中间那段竖排导语的第五句：“当黄铜星盘的指针再次指向永昼____，他终于越过静止的雪线……”把星盘指针拨到那个时刻吧！",
    puzzle: {
      id: "puzzle_noon_clock",
      kind: "clock",
      title: "谜题四（下）· 重逢的星盘刻度",
      bookLocation: "线索位置：护封封底竖排导语第五行",
      prompt: "旋转黄铜星盘的时针，将其对准「永昼正午（12:00）」：",
      answers: ["12"],
      hints: [
        "封底写着：“当黄铜星盘的指针再次指向永昼正午”。",
        "正午也就是表盘最正上方的 12 点钟位置！",
        "点按“向前拨动 / 对准正午”，让金色指针停在 12 点方向即可。",
      ],
      clueUnlocked: {
        id: "clue_4b",
        title: "指针已指向 12:00 永昼正午",
        detail: "黄铜星盘恢复跳动，天文台大门缓缓开启。",
      },
      nextId: "a5_1",
    },
  },

  // ================= ACT 5: FINAL KEY & RESCUE K =================
  a5_1: {
    id: "a5_1",
    act: 5,
    altitudeLabel: "第五站 · 永昼峰顶大门前",
    mood: "stella",
    speaker: "linabell",
    speakerName: "玲娜贝儿 LinaBell",
    portraitMood: "playful",
    text: "锵锵——其实我根本不是什么坏狐狸啦！是我答应帮 K 把这份冒着傻气又无比认真的礼物，一路护送到你眼前的~",
    nextId: "a5_2",
  },
  a5_2: {
    id: "a5_2",
    act: 5,
    altitudeLabel: "第五站 · 永昼峰顶大门前",
    mood: "stella",
    speaker: "stella",
    speakerName: "星黛露 StellaLou",
    portraitMood: "excited",
    text: "门马上就要打开啦！最后一步，请念出第 5 页献词里的那个专属称呼——“此书献给我的____：祝慧娟。”",
    nextId: "a5_puzzle",
  },
  a5_puzzle: {
    id: "a5_puzzle",
    act: 5,
    altitudeLabel: "第五站 · 最后的钥匙",
    mood: "stella",
    speaker: "stella",
    speakerName: "星黛露的最终提示",
    portraitMood: "excited",
    text: "翻到第 5 页（就是你扫描二维码的那一页），填上他在献词里对你的称呼，推开天文台的大门吧：",
    puzzle: {
      id: "puzzle_final_star",
      kind: "text",
      title: "最终谜题 · 献词里的暗语",
      bookLocation: "线索位置：书内第 5 页（二维码上方那行字）",
      prompt: "“此书献给我的□□：祝慧娟。”（两个字）：",
      answers: ["星星"],
      placeholder: "输入那两个字…",
      hints: [
        "就是带你进入这个网站的二维码上方那行字哦。",
        "“此书献给我的□□：祝慧娟。”",
        "答案是：星星。",
      ],
      clueUnlocked: {
        id: "clue_5",
        title: "终极钥匙：我的星星",
        detail: "门扉在虹晕与星光中敞开，K 正站在永昼的黄昏里等你。",
      },
      nextId: "finale_1",
    },
  },

  // ================= FINALE: CONFESSION & PASS =================
  finale_1: {
    id: "finale_1",
    act: 5,
    altitudeLabel: "终点 · 白昼山峰顶天文台",
    mood: "finale",
    speaker: "narrator",
    speakerName: "旁白",
    text: "石门轻响开启。柔和的七色彩虹贴着云海边缘弯成光环，雪花在金色的夕光里温柔悬浮。站在天文台中央的那个人转过身来，手里正握着一枚走动着的黄铜星盘。",
    nextId: "finale_2",
  },
  finale_2: {
    id: "finale_2",
    act: 5,
    altitudeLabel: "终点 · 白昼山峰顶天文台",
    mood: "finale",
    speaker: "carson",
    speakerName: "K（Carson）",
    text: "祝祝，你终于来了！谢谢你翻过这本“假装是一本科幻小说”的书，一路找到这里。",
    nextId: "finale_3",
  },
  finale_3: {
    id: "finale_3",
    act: 5,
    altitudeLabel: "终点 · 给祝慧娟的信",
    mood: "finale",
    speaker: "carson",
    speakerName: "K 的告白信",
    text: "我做这本《看山的人》，其实是因为听说《看海的人》里的人为了追上慢下来的时间，要走过很长的下坡路。而我想告诉你：哪怕外面的世界跑得再快，只要和你在一起的每一天，时间都像停在最温柔的黄昏里一样值得珍藏。",
    nextId: "finale_4",
  },
  finale_4: {
    id: "finale_4",
    act: 5,
    altitudeLabel: "终点 · 给祝慧娟的信",
    mood: "finale",
    speaker: "carson",
    speakerName: "K（Carson）",
    text: "所以，祝慧娟——我的星星：这本书只是序章，真正的故事在封底之外。你愿意和我一起，继续走接下来人生里的每一场冒险吗？",
    isFinale: true,
  },
};
