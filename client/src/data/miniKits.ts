/**
 * The Mini Kits — Lovevery's one-time-purchase mini sets ($50 each, no subscription).
 *
 * Data verified 2026-12-05 against lovevery.com PDPs / collection pages,
 * the official Help Center, the 2026-10-28 Business Wire launch release, and
 * same-source retailer copy (Target / Walmart / Babylist) where a PDP could
 * not be fully extracted. Anything not verifiable is left out or flagged in
 * `dataNote` — never filled in by guesswork.
 * Research file: ~/workspace/loveveryfans-audit/mini-kit-research-2026-12-05.md
 */

export interface MiniKitItem {
  /** Chinese display name (translation of the official English name). */
  name: string;
  /** Official English item name, verbatim from lovevery.com / same-source retailer copy. */
  englishName: string;
  /** Short factual note from the official listing, if any. */
  note?: string;
  noteEn?: string;
  /** If this item also appears in a Play Kit (official Help Center crossover list), that kit's name. */
  crossoverFrom?: string;
}

export interface MiniKit {
  id: string;
  line: "mini";
  /** Official English product name. */
  name: string;
  /** Chinese display name. */
  nameCn: string;
  ageStartMonths: number;
  /** Official age label, e.g. "0+", "18+", "Ages 3+". */
  ageLabel: string;
  ageRange: string;
  ageRangeEn: string;
  /** 2025 = first batch (at-home development themes); 2026 = second batch (on-the-go scenes, carries the official "New" tag). */
  batch: 2025 | 2026;
  price: 50;
  /** Official "Key Features" contents summary, verbatim where available. Undefined = not stated on the official PDP (n/a). */
  composition?: string;
  compositionCn?: string;
  /** Official one-line description from the PDP, where captured. */
  tagline?: string;
  taglineCn?: string;
  items: MiniKitItem[];
  /** Sales channels named in official / launch sources. */
  channels: string[];
  officialUrl: string;
  color: string;
  bgColor: string;
  lightColor: string;
  /** Data-quality caveat for this kit (n/a items, naming conflicts, regional differences). */
  dataNote?: string;
  dataNoteEn?: string;
  /** True when the official contents list does not separately list a Play Guide (does NOT mean none is included). */
  playGuideNotListed?: boolean;
}

const C = (color: string, bgColor: string, lightColor: string) => ({ color, bgColor, lightColor });

export const miniKits: MiniKit[] = [
  {
    id: "floor-to-stroller",
    line: "mini",
    name: "Floor to Stroller Mini Kit",
    nameCn: "地板到推车迷你套装",
    ageStartMonths: 0,
    ageLabel: "0+",
    ageRange: "0 个月起",
    ageRangeEn: "0+ months",
    batch: 2026,
    price: 50,
    composition: "Includes 5 travel-friendly playthings designed for stroller rides and fun on-the-go",
    compositionCn: "含 5 件便携玩具（为推车出行和外出玩耍设计）",
    tagline: "Engaging ways to play, wherever you go — Encourage visual, auditory, and sensory exploration with this set of newborn-ready playthings.",
    taglineCn: "走到哪儿玩到哪儿——用这组适合新生儿的玩具，鼓励宝宝进行视觉、听觉和感官探索。",
    items: [
      { name: "滚动游戏垫", englishName: "Roll & Go Play Mat" },
      { name: "推车床铃", englishName: "Stroller Mobile" },
      { name: "卡片支架", englishName: "Standing Card Holder", crossoverFrom: "The Looker" },
      { name: "推车卡片夹", englishName: "Stroller Card Holder" },
      { name: "简单与复杂黑白卡片", englishName: "Simple & Complex Black & White Cards" },
    ],
    channels: ["Lovevery.com", "Target", "Walmart"],
    officialUrl: "https://lovevery.com/products/mini-kits-floor-to-stroller",
    ...C("#C38D9E", "#FBF1F4", "#F6E3E9"),
    playGuideNotListed: true,
  },
  {
    id: "happy-diaper-changes",
    line: "mini",
    name: "Happy Diaper Changes Mini Kit",
    nameCn: "快乐换尿布迷你套装",
    ageStartMonths: 0,
    ageLabel: "0+",
    ageRange: "0 个月起",
    ageRangeEn: "0+ months",
    batch: 2026,
    price: 50,
    composition: "Includes 4 playthings, 1 book, and 1 Play Guide",
    compositionCn: "含 4 件玩具 + 1 本书 + 1 本玩乐指南",
    items: [
      { name: "易挂木质床铃臂", englishName: "Easy Hang Wooden Mobile Arm", crossoverFrom: "The Looker" },
      { name: "双面床铃圆盘", englishName: "Double-Sided Mobile Disc" },
      { name: "毛毡球床铃", englishName: "Felt Ball Mobile" },
      { name: "摇铃牙胶套装", englishName: "Rattle Teether Set" },
      { name: "《宝宝的脸》迷你书", englishName: "'Baby Faces' Mini Book" },
      { name: "玩乐指南", englishName: "Play Guide" },
    ],
    channels: ["Lovevery.com", "Target"],
    officialUrl: "https://lovevery.com/products/mini-kits-happy-diaper-changes",
    ...C("#E8A87C", "#FFF5EE", "#FDEEE3"),
  },
  {
    id: "busy-baby",
    line: "mini",
    name: "Busy Baby Mini Kit",
    nameCn: "忙碌宝宝迷你套装",
    ageStartMonths: 3,
    ageLabel: "3+",
    ageRange: "3 个月起",
    ageRangeEn: "3+ months",
    batch: 2026,
    price: 50,
    compositionCn: "官网未明示玩具件数（n/a）",
    tagline: "Turn yourself into a wearable play space with fun sensory playthings that won't fall to the floor.",
    taglineCn: "把自己变成一个可以随身带着的游戏空间——有趣的感官玩具不会掉到地上。",
    items: [
      { name: "系玩斜挎包", englishName: "Attach & Play Crossbody Bag", note: "配件可系在斜挎包上，也可收进包里", noteEn: "Accessories attach to crossbody or can be stored inside" },
      { name: "系玩配件", englishName: "Attach & Play Accessories", note: "含围巾、布书、有机牙胶标签、游戏镜", noteEn: "Includes scarf, soft book, organic teether tags, play mirror" },
      { name: "《猫头鹰妈妈》木质书", englishName: "'Mama Owl' Wooden Book" },
      { name: "猫头鹰妈妈手指偶", englishName: "Mama Owl Finger Puppet" },
      { name: "玩乐指南", englishName: "Play Guide" },
    ],
    channels: ["Lovevery.com", "Target", "Walmart"],
    officialUrl: "https://lovevery.com/products/mini-kits-busy-baby",
    ...C("#D4A574", "#FBF4EA", "#F5E8D5"),
  },
  {
    id: "grab-and-go",
    line: "mini",
    name: "Grab & Go Mini Kit",
    nameCn: "随手带迷你套装",
    ageStartMonths: 9,
    ageLabel: "9+",
    ageRange: "9 个月起",
    ageRangeEn: "9+ months",
    batch: 2026,
    price: 50,
    compositionCn: "官网未明示件数构成（n/a；Target 版标注 4pc）",
    items: [
      { name: "点击形状玩具", englishName: "Click Shape Player" },
      { name: "粘转彩色转轮", englishName: "Stick & Spin Color Wheel" },
      { name: "不锈钢零食杯", englishName: "Stainless Steel Snack Cup" },
      { name: "沙沙纸巾", englishName: "Crinkle Tissues", note: "盒装背面文案作 Crinkle Tissue Teether Ring，确切官网名 n/a", noteEn: "Box copy reads Crinkle Tissue Teether Ring; exact official name n/a" },
      { name: "拉链收纳袋", englishName: "Zip & Go Storage Pouch" },
      { name: "《躲猫猫》纸板书", englishName: "'Peek-a-Boo' Board Book", crossoverFrom: "The Inspector (book bundle)" },
      { name: "玩乐指南", englishName: "Play Guide" },
    ],
    channels: ["Lovevery.com", "Target", "Walmart"],
    officialUrl: "https://lovevery.com/products/mini-kits-grab-and-go",
    ...C("#7FB685", "#EEFAF0", "#E2F5E5"),
    dataNote: "本款官网 PDP 正文未能完整提取，内容物为 Target/Walmart 厂商文案（与官网同源）；官网博客对同款使用了不同名称（Clicky Shapes、Color Spinner、《There It Is!》纸板书），确切官网命名待复核。",
    dataNoteEn: "Contents are from Target/Walmart manufacturer copy (same source as the official PDP); Lovevery's blog uses different names for this kit (Clicky Shapes, Color Spinner, 'There It Is!' Board Book). Exact official naming pending re-verification.",
  },
  {
    id: "zoom-and-sort-carport",
    line: "mini",
    name: "Zoom & Sort Carport Mini Kit",
    nameCn: "疾驰分拣车库迷你套装",
    ageStartMonths: 12,
    ageLabel: "12+",
    ageRange: "12 个月起",
    ageRangeEn: "12+ months",
    batch: 2026,
    price: 50,
    composition: "Includes 4 playthings and 1 Play Guide",
    compositionCn: "含 4 件玩具 + 1 本玩乐指南",
    tagline: "Fun with shapes, colors, and cars — Explore shape sorting, color matching, and early problem solving…",
    taglineCn: "和形状、颜色、小汽车一起玩——探索形状分拣、颜色配对和早期的问题解决。",
    items: [
      { name: "疾驰分拣车库", englishName: "Zoom & Sort Carport" },
      { name: "疾驰分拣木质小车", englishName: "Zoom & Sort Wooden Cars" },
      { name: "疾驰分拣木质形状块", englishName: "Zoom & Sort Wooden Shapes", note: "含圆柱、棱柱、立方体", noteEn: "Cylinder, prism, cube" },
      { name: "《在路上》游戏书", englishName: "'On the Road' Play Book", note: "可展开成一张道路地图", noteEn: "Unfolds into a road map" },
      { name: "玩乐指南", englishName: "Play Guide" },
    ],
    channels: ["Lovevery.com", "Target"],
    officialUrl: "https://lovevery.com/products/mini-kits-zoom-and-sort-carport",
    ...C("#6C8EAD", "#EFF4F9", "#E0EAF3"),
  },
  {
    id: "in-the-car",
    line: "mini",
    name: "In The Car Mini Kit",
    nameCn: "车里玩迷你套装",
    ageStartMonths: 18,
    ageLabel: "18+",
    ageRange: "18 个月起",
    ageRangeEn: "18+ months",
    batch: 2026,
    price: 50,
    composition: "Includes 4 playthings, 1 book, and 1 Play Guide",
    compositionCn: "含 4 件玩具 + 1 本书 + 1 本玩乐指南",
    tagline: "A set of play that's car-seat friendly and designed for play on the go.",
    taglineCn: "一组适合在汽车安全座椅上玩、专为出行设计的玩具。",
    items: [
      { name: "小镇驾驶腿上垫", englishName: "Drive Around Town Lap Mat" },
      { name: "小镇驾驶小车", englishName: "Drive Around Town Cars" },
      { name: "疾驰滑块", englishName: "Vroom & Zoom Slider" },
      { name: "迷你棉布娃娃", englishName: "Mini Cotton Baby Doll" },
      { name: "《今天是你的日子，宝贝》活动书", englishName: "'It's Your Day, Baby' Activity Book" },
      { name: "玩乐指南", englishName: "Play Guide" },
    ],
    channels: ["Lovevery.com", "Walmart"],
    officialUrl: "https://lovevery.com/products/mini-kits-in-the-car",
    ...C("#85CDCA", "#EFFAFA", "#DFF3F2"),
  },
  {
    id: "at-the-restaurant",
    line: "mini",
    name: "At The Restaurant Mini Kit",
    nameCn: "餐厅里迷你套装",
    ageStartMonths: 18,
    ageLabel: "18+",
    ageRange: "18 个月起",
    ageRangeEn: "18+ months",
    batch: 2026,
    price: 50,
    composition: "Includes 4 playthings, 2 books, and 1 Play Guide",
    compositionCn: "含 4 件玩具 + 2 本书 + 1 本玩乐指南",
    items: [
      { name: "说与敲形状杯", englishName: "Say & Smash Shape Cups" },
      { name: "旋转分拣滚轮板", englishName: "Spin & Sort Roller Board" },
      { name: "《农场与食物》水画活动书", englishName: "'Farm & Food' Water Activity Book" },
      { name: "大力水画笔", englishName: "Strong Hands Water Pen" },
      { name: "《山姆在餐厅》纸板书", englishName: "'Sam at the Restaurant' Board Book" },
      { name: "玩乐指南", englishName: "Play Guide" },
    ],
    channels: ["Lovevery.com", "Walmart"],
    officialUrl: "https://lovevery.com/products/mini-kits-at-the-restaurant",
    ...C("#A26F92", "#FBF1F7", "#F3E0EC"),
  },
  {
    id: "on-the-airplane",
    line: "mini",
    name: "On the Airplane Mini Kit",
    nameCn: "飞机上迷你套装",
    ageStartMonths: 18,
    ageLabel: "18+",
    ageRange: "18 个月起",
    ageRangeEn: "18+ months",
    batch: 2026,
    price: 50,
    composition: "Includes 3 playthings, 1 book, and 1 Play Guide",
    compositionCn: "含 3 件玩具 + 1 本书 + 1 本玩乐指南",
    tagline: "Get ready for takeoff with flight-friendly ways to play that make flying fun.",
    taglineCn: "准备起飞——用适合在飞行中玩的方式，让坐飞机变得有趣。",
    items: [
      { name: "《莉亚娜的第一次飞行》纸板书", englishName: "'Liana's First Flight' Board Book", note: "与 Delta Air Lines 合作款；故事跟着莉亚娜坐一趟真实的达美航班", noteEn: "Delta Air Lines collaboration; the story follows Liana on a real Delta flight" },
      { name: "真实机场贴纸静电贴书", englishName: "Real Airport Sticker Cling Book" },
      { name: "房屋参观开关板", englishName: "House Tour Switch Board", note: "安静模式，只有灯光、没有声音", noteEn: "Quiet, lights-only mode" },
      { name: "粘贴星星", englishName: "Stick & Pop Star" },
      { name: "玩乐指南", englishName: "Play Guide" },
    ],
    channels: ["Lovevery.com", "Walmart"],
    officialUrl: "https://lovevery.com/products/mini-kits-on-the-airplane",
    ...C("#5B8C5A", "#F0F7F0", "#E0EFE0"),
  },
  {
    id: "busy-toddler",
    line: "mini",
    name: "Busy Toddler Mini Kit",
    nameCn: "忙碌幼儿迷你套装",
    ageStartMonths: 18,
    ageLabel: "18+",
    ageRange: "18 个月起",
    ageRangeEn: "18+ months",
    batch: 2026,
    price: 50,
    composition: "Includes 3 playthings and 1 book",
    compositionCn: "含 3 件玩具 + 1 本书",
    tagline: "A set of fun and engaging ways to play and learn together or independently.",
    taglineCn: "一组有趣又有吸引力的玩法，可以一起玩，也可以让孩子自己玩中学。",
    items: [
      { name: "颜色形状锁立方", englishName: "Color & Shape Lock Cube" },
      { name: "配对叠杯板", englishName: "Match & Stack Cup Board" },
      { name: "《一起唱歌》纸板书", englishName: "'Play Songs' Board Book" },
      { name: "唱歌手偶套装", englishName: "Play Songs Puppet Set" },
    ],
    channels: ["Lovevery.com", "Target", "Walmart"],
    officialUrl: "https://lovevery.com/products/mini-kits-busy-toddler",
    ...C("#9B7ED8", "#F5F1FC", "#EAE2F8"),
    dataNote: "Play Guide 是否列于官网 Key Features 待复核：Walmart 厂商文案称本款配有专家 Play Guide，官网摘录未单列。",
    dataNoteEn: "Whether a Play Guide is listed in the official Key Features is pending re-verification: Walmart manufacturer copy says this kit comes with an expert Play Guide; the official PDP extract did not list one separately.",
  },
  {
    id: "how-do-you-feel",
    line: "mini",
    name: "How Do You Feel? Mini Kit",
    nameCn: "你感觉怎么样迷你套装",
    ageStartMonths: 18,
    ageLabel: "18+",
    ageRange: "18 个月起",
    ageRangeEn: "18+ months",
    batch: 2026,
    price: 50,
    compositionCn: "美版官网未明示件数构成（n/a；Target 版标注 12pc）",
    items: [
      { name: "《我难过》", englishName: "I Feel Sad (book)" },
      { name: "《我生气》", englishName: "I Feel Angry (book)", note: "美国开箱实拍中同书作 I Feel Mad，美版确切书名 n/a", noteEn: "Seen as 'I Feel Mad' in a US unboxing; exact US title n/a" },
      { name: "《我害怕》", englishName: "I Feel Scared (book)" },
      { name: "《我开心》", englishName: "I Feel Happy (book)" },
      { name: "点击切换表情娃娃", englishName: "Click & Switch Emotion Dolls" },
      { name: "轮流滑梯躲藏玩具", englishName: "Take Turns Slide & Hide" },
      { name: "练习分享滑板车", englishName: "Practise Sharing Scooter", note: "欧版拼写 Practise；美版原文 n/a", noteEn: "EU spelling 'Practise'; US wording n/a" },
      { name: "合作跷跷板", englishName: "Work Together Teeter Totter" },
      { name: "玩乐指南", englishName: "Play Guide" },
    ],
    channels: ["Lovevery.com", "Target"],
    officialUrl: "https://lovevery.com/products/mini-kits-how-do-you-feel",
    ...C("#C97B84", "#FBF0F1", "#F6E1E3"),
    dataNote: "美国官网 PDP 正文未能完整提取，内容物取自 Lovevery 官方欧洲站同款页面原文；美版书名与拼写待复核。Target 版商品名为 “Name Your Feelings”（18m+，12pc，$49.99）。",
    dataNoteEn: "The US PDP could not be fully extracted; contents are from Lovevery's official EU store page for the same kit. US book titles and spelling are pending re-verification. Target sells it as 'Name Your Feelings' (18m+, 12pc, $49.99).",
  },
  {
    id: "set-the-scene",
    line: "mini",
    name: "Set the Scene Mini Kit",
    nameCn: "场景搭建迷你套装",
    ageStartMonths: 24,
    ageLabel: "24+",
    ageRange: "24 个月起",
    ageRangeEn: "24+ months",
    batch: 2026,
    price: 50,
    composition: "Includes 3 playthings and 1 book",
    compositionCn: "含 3 件玩具 + 1 本书",
    tagline: "Help your child bring their real world experiences into rich and engaging pretend play.",
    taglineCn: "帮助孩子把真实生活里的经历，带进丰富有趣的假装游戏里。",
    items: [
      { name: "小熊栖息地讲故事场景", englishName: "Bear Habitat Storytelling Scene", note: "可拉链收起，方便外出携带", noteEn: "Bear Habitat zips up for easy on-the-go play" },
      { name: "真实动物贴纸静电贴书", englishName: "Real Animals Sticker Cling Book" },
      { name: "木质角色拼搭", englishName: "Wooden Character Creator" },
      { name: "《和尼尔一起数数》纸板书", englishName: "'Count with Neal' Board Book", note: "Walmart 文案作 'Counting with Neal'，以官网为准", noteEn: "Walmart copy reads 'Counting with Neal'; official PDP wording shown here" },
    ],
    channels: ["Lovevery.com", "Walmart"],
    officialUrl: "https://lovevery.com/products/mini-kits-set-the-scene",
    ...C("#8B7355", "#F7F2EC", "#EDE4D8"),
    playGuideNotListed: true,
  },
  {
    id: "lets-go",
    line: "mini",
    name: "Let's Go! Mini Kit",
    nameCn: "出发吧迷你套装",
    ageStartMonths: 36,
    ageLabel: "Ages 3+",
    ageRange: "3 岁起",
    ageRangeEn: "Ages 3+",
    batch: 2026,
    price: 50,
    compositionCn: "官网未明示件数构成（n/a）",
    tagline: "Exciting ways to play independently wherever you go.",
    taglineCn: "走到哪里，都能自己玩起来的有趣玩法。",
    items: [
      { name: "出发吧腿上桌", englishName: "Let's Go! Lap Desk", note: "内含绘画、角色磁贴、用塑料积木搭建等玩法；可拉链收起存放", noteEn: "Includes drawing, character magnets, and building with plastic bricks; lap desk zips up and stores ways to play" },
      { name: "摇一摇找一找管", englishName: "Shake & Search Tube" },
      { name: "颜色分类磁贴迷宫", englishName: "Color Sort Magnet Maze" },
    ],
    channels: ["Lovevery.com", "Walmart"],
    officialUrl: "https://lovevery.com/products/mini-kits-lets-go",
    ...C("#4E7A9A", "#EEF4F8", "#DEEAF2"),
    playGuideNotListed: true,
  },
  {
    id: "explore-on-the-floor",
    line: "mini",
    name: "Explore on the Floor Mini Kit",
    nameCn: "地板探索迷你套装",
    ageStartMonths: 0,
    ageLabel: "0+",
    ageRange: "0 个月起",
    ageRangeEn: "0+ months",
    batch: 2025,
    price: 50,
    composition: "Includes 3 playthings and 1 book",
    compositionCn: "含 3 件玩具 + 1 本书",
    items: [
      { name: "随时活动垫", englishName: "Anytime Activity Mat" },
      { name: "高对比度木质书", englishName: "High-Contrast Wooden Book" },
      { name: "黑白墙贴", englishName: "Black & White Wall Decals" },
      { name: "彩虹摇铃环", englishName: "Rainbow Rattle Link" },
      { name: "玩乐指南", englishName: "Play Guide" },
    ],
    channels: ["Lovevery.com", "Target"],
    officialUrl: "https://lovevery.com/products/mini-kits-explore-on-the-floor",
    ...C("#B08968", "#F8F3EE", "#EFE5DB"),
  },
  {
    id: "crawl-to-me",
    line: "mini",
    name: "Crawl to Me Mini Kit",
    nameCn: "爬向我迷你套装",
    ageStartMonths: 6,
    ageLabel: "6+",
    ageRange: "6 个月起",
    ageRangeEn: "6+ months",
    batch: 2025,
    price: 50,
    composition: "Includes 3 playthings and 1 book",
    compositionCn: "含 3 件玩具 + 1 本书",
    items: [
      { name: "摇滚不倒翁", englishName: "Shake & Roll Wobbler" },
      { name: "探索积木", englishName: "More to Explore Building Blocks" },
      { name: "抓握旋转硅胶牙胶", englishName: "Grasp & Turn Silicone Teether" },
      { name: "《我一直爱你》纸板书", englishName: "'I Love You All the Time' Board Book", crossoverFrom: "The Inspector" },
      { name: "玩乐指南", englishName: "Play Guide" },
    ],
    channels: ["Lovevery.com", "Target"],
    officialUrl: "https://lovevery.com/products/mini-kits-crawl-to-me",
    ...C("#7A9B76", "#F1F7F0", "#E3EFE1"),
    dataNote: "内容物据 Babylist 厂商文案（件数口径与官网集合页月龄自洽），官网 PDP 待逐字复核。Target 零售名为 Baby Movement Play Collection，月龄标 5m+，以官网 6+ 为准。",
    dataNoteEn: "Contents are from Babylist manufacturer copy (consistent with the official collection page); the official PDP is pending verbatim re-verification. Target sells it as the Baby Movement Play Collection labeled 5m+; the official 6+ is used here.",
  },
  {
    id: "little-cause-big-effect",
    line: "mini",
    name: "Little Cause, Big Effect Mini Kit",
    nameCn: "小因果大效果迷你套装",
    ageStartMonths: 9,
    ageLabel: "9+",
    ageRange: "9 个月起",
    ageRangeEn: "9+ months",
    batch: 2025,
    price: 50,
    composition: "Includes 4 playthings and 1 book",
    compositionCn: "含 4 件玩具 + 1 本书",
    items: [
      { name: "投球寻找盒", englishName: "Drop & Find Ball Box" },
      { name: "发声雨声摇铃", englishName: "Making Sounds Rain Rattle" },
      { name: "这是我镜子", englishName: "It's Me! Mirror" },
      { name: "木质球", englishName: "Wooden Ball" },
      { name: "《哎呀》纸板书", englishName: "'Uh-Oh' Board Book" },
      { name: "玩乐指南", englishName: "Play Guide" },
    ],
    channels: ["Lovevery.com", "Target"],
    officialUrl: "https://lovevery.com/products/mini-kits-little-cause-big-effect",
    ...C("#D98E73", "#FCF2EC", "#F7E3D8"),
    dataNote: "内容物据 Babylist 厂商文案（件数口径与官网集合页月龄自洽），官网 PDP 待逐字复核。Target 零售名为 Baby Cause & Effect Play Collection。",
    dataNoteEn: "Contents are from Babylist manufacturer copy (consistent with the official collection page); the official PDP is pending verbatim re-verification. Target sells it as the Baby Cause & Effect Play Collection.",
  },
  {
    id: "walk-and-talk",
    line: "mini",
    name: "Walk & Talk Mini Kit",
    nameCn: "边走边说迷你套装",
    ageStartMonths: 12,
    ageLabel: "12+",
    ageRange: "12 个月起",
    ageRangeEn: "12+ months",
    batch: 2025,
    price: 50,
    composition: "Includes 3 playthings and 1 book",
    compositionCn: "含 3 件玩具 + 1 本书",
    tagline: "Introduces first words for language learning",
    taglineCn: "引入宝宝的第一批词汇，支持语言学习。",
    items: [
      { name: "木质投放滚动坡道", englishName: "Wooden Drop & Roll Ramp" },
      { name: "我的第一个钱包", englishName: "My First Wallet", note: "拉链钱包，含木质硬币和卡片", noteEn: "Zipper wallet with wooden coins and cards" },
      { name: "大孩子球", englishName: "Big Kid Ball" },
      { name: "《我的第一批词汇》纸板书", englishName: "'My First Words' Board Book", crossoverFrom: "The Thinker (book bundle)" },
      { name: "玩乐指南", englishName: "Play Guide" },
    ],
    channels: ["Lovevery.com", "Target"],
    officialUrl: "https://lovevery.com/products/mini-kits-walk-talk",
    ...C("#6EAB78", "#EFF8F0", "#E1F2E3"),
  },
  {
    id: "recipes-for-me",
    line: "mini",
    name: "Recipes for Me Mini Kit",
    nameCn: "我的小食谱迷你套装",
    ageStartMonths: 18,
    ageLabel: "18+",
    ageRange: "18 个月起",
    ageRangeEn: "18+ months",
    batch: 2025,
    price: 50,
    composition: "Includes 4 playthings and 1 visual recipe book",
    compositionCn: "含 4 件玩具 + 1 本图示食谱书",
    items: [
      { name: "围裙", englishName: "Apron" },
      { name: "我的第一本食谱", englishName: "My First Recipes", note: "分步骤图示指南，含 50 个食谱（即本款的图示食谱书）", noteEn: "Step-by-step visual guide with 50 recipes — this is the kit's visual recipe book" },
      { name: "可叠分数杯", englishName: "Stackable Fraction Cups", crossoverFrom: "The Analyst" },
      { name: "食谱备料杯", englishName: "Recipe Prep Cups" },
      { name: "不锈钢碗", englishName: "Stainless Steel Bowl" },
    ],
    channels: ["Lovevery.com", "Target"],
    officialUrl: "https://lovevery.com/products/mini-kits-recipes-for-me",
    ...C("#C4553B", "#FBF0EC", "#F6E0D8"),
    playGuideNotListed: true,
  },
  {
    id: "think-it-out",
    line: "mini",
    name: "Think It Out Mini Kit",
    nameCn: "动脑想一想迷你套装",
    ageStartMonths: 18,
    ageLabel: "18+",
    ageRange: "18 个月起",
    ageRangeEn: "18+ months",
    batch: 2025,
    price: 50,
    composition: "Includes 2 sets of activity-based playthings and 1 book",
    compositionCn: "含 2 组活动类玩具 + 1 本书",
    tagline: "A collection perfect for building problem solving skills through play.",
    taglineCn: "一组很适合通过玩耍培养解决问题能力的套装。",
    items: [
      { name: "量一量木质钉板拼图", englishName: "Size Up Wooden Peg Puzzle" },
      { name: "蒙特梭利农场动物配对", englishName: "On the Farm Animal Match Inspired By Montessori", note: "含束口袋；是 The Companion 中 Montessori Animal Match 的扩展版", noteEn: "Includes a drawstring bag; an expanded version of the Montessori Animal Match from The Companion", crossoverFrom: "The Companion (expanded version)" },
      { name: "《赖兰说不》纸板书", englishName: "'Rylan Says No!' Board Book", crossoverFrom: "The Companion (book bundle)" },
    ],
    channels: ["Lovevery.com", "Target"],
    officialUrl: "https://lovevery.com/products/mini-kits-think-it-out",
    ...C("#5F7A8C", "#EFF4F7", "#DFE9EF"),
    playGuideNotListed: true,
    dataNote: "Target 版标题作 21m+，其商品描述自身亦作 18 个月起；月龄以官网 18+ 为准。",
    dataNoteEn: "Target's listing title says 21m+ while its own description says 18 months and up; the official 18+ is used here.",
  },
  {
    id: "ready-for-routines",
    line: "mini",
    name: "Ready for Routines Mini Kit",
    nameCn: "日常流程准备迷你套装",
    ageStartMonths: 18,
    ageLabel: "18+",
    ageRange: "18 个月起",
    ageRangeEn: "18+ months",
    batch: 2025,
    price: 50,
    composition: "Includes 2 sets of skill-based playthings and 1 book",
    compositionCn: "含 2 组技能类玩具 + 1 本书",
    tagline: "A collection perfect for building practical skills through play.",
    taglineCn: "一组很适合通过玩耍培养生活实践技能的套装。",
    items: [
      { name: "跟我做流程板", englishName: "Follow Along Routine Board", note: "Target/Shipt 文案作 Magnetic Follow Along Routine Board（磁性）", noteEn: "Target/Shipt copy calls it the Magnetic Follow Along Routine Board" },
      { name: "倒计时彩色计时器", englishName: "Countdown Color Timer", crossoverFrom: "The Researcher" },
      { name: "《出门啦》纸板书", englishName: "'Out the Door' Board Book", crossoverFrom: "The Storyteller" },
    ],
    channels: ["Lovevery.com", "Target"],
    officialUrl: "https://lovevery.com/products/mini-kits-ready-for-routines",
    ...C("#7C6AAE", "#F3F0FA", "#E7E1F4"),
    playGuideNotListed: true,
  },
  {
    id: "sort-and-match",
    line: "mini",
    name: "Sort & Match Mini Kit",
    nameCn: "分类配对迷你套装",
    ageStartMonths: 18,
    ageLabel: "18+",
    ageRange: "18 个月起",
    ageRangeEn: "18+ months",
    batch: 2025,
    price: 50,
    composition: "Includes 3 playthings and 1 book",
    compositionCn: "含 3 件玩具 + 1 本书",
    tagline: "Expands vocabulary and introduces new concepts like opposites",
    taglineCn: "扩展词汇，并引入「相反」等新概念。",
    items: [
      { name: "随身栖息地配对", englishName: "On-the-Go Habitat Match" },
      { name: "生物贴布", englishName: "Creature & Critter Patches" },
      { name: "随身收纳包", englishName: "Carry-Along Kit" },
      { name: "《相反》纸板书", englishName: "'Opposites' Board Book", crossoverFrom: "The Adventurer (book bundle)" },
    ],
    channels: ["Lovevery.com", "Target"],
    officialUrl: "https://lovevery.com/products/mini-kits-sort-match",
    ...C("#A87E4F", "#F8F3EC", "#EFE3D2"),
    playGuideNotListed: true,
    dataNote: "Target 版标题作 17m+，月龄以官网 18+ 为准。",
    dataNoteEn: "Target's listing title says 17m+; the official 18+ is used here.",
  },
  {
    id: "feel-it-all",
    line: "mini",
    name: "Feel It All Mini Kit",
    nameCn: "感受全部情绪迷你套装",
    ageStartMonths: 24,
    ageLabel: "24+",
    ageRange: "24 个月起",
    ageRangeEn: "24+ months",
    batch: 2025,
    price: 50,
    composition: "Includes 3 playthings and 1 book",
    compositionCn: "含 3 件玩具 + 1 本书",
    tagline: "A collection perfect for building strategies for when big emotions arise.",
    taglineCn: "一组很适合帮孩子建立大情绪应对策略的套装。",
    items: [
      { name: "《我感受，我可以》", englishName: "'I Feel, I Can' Book" },
      { name: "我感受我可以磁贴游戏", englishName: "I Feel, I Can Magnet Game", note: "官方博客作 “I Feel, I Can” Magnet Game & Path", noteEn: "The official blog calls it the “I Feel, I Can” Magnet Game & Path" },
      { name: "平静圈", englishName: "Calming Circle", crossoverFrom: "The Persister" },
      { name: "玩乐指南", englishName: "Play Guide" },
    ],
    channels: ["Lovevery.com", "Target"],
    officialUrl: "https://lovevery.com/products/mini-kits-feel-it-all",
    ...C("#B5654D", "#FAF1ED", "#F3E0D8"),
    dataNote: "欧洲站同款另列一件 Make a Plan Emotion Map，美版是否包含为 n/a（待复核）；以上为美国官网口径。Target 版月龄标 18m+，以官网 24+ 为准。",
    dataNoteEn: "The EU store page for this kit also lists a Make a Plan Emotion Map; whether the US version includes it is n/a (pending re-verification). The list above follows the US store. Target labels it 18m+; the official 24+ is used here.",
  },
];

export function getMiniKitById(id: string): MiniKit | undefined {
  return miniKits.find((m) => m.id === id);
}

/**
 * Same-age cross-reference between Play Kits and Mini Kits.
 * Source: positioning research §4.3 (official age labels on both lines).
 * Play Kit stays the default recommendation; Mini Kits are the
 * gift / travel / try-it alternative at the same age.
 */
export const PLAY_KIT_MINI_MAP: Record<string, string[]> = {
  looker: ["explore-on-the-floor", "floor-to-stroller", "happy-diaper-changes"],
  charmer: ["busy-baby"],
  senser: ["crawl-to-me"],
  explorer: ["grab-and-go", "little-cause-big-effect"],
  thinker: ["zoom-and-sort-carport", "walk-and-talk"],
  babbler: ["zoom-and-sort-carport", "walk-and-talk"],
  adventurer: [
    "sort-and-match", "think-it-out", "recipes-for-me", "ready-for-routines",
    "on-the-airplane", "at-the-restaurant", "in-the-car", "busy-toddler", "how-do-you-feel",
  ],
  realist: [
    "sort-and-match", "think-it-out", "recipes-for-me", "ready-for-routines",
    "on-the-airplane", "at-the-restaurant", "in-the-car", "busy-toddler", "how-do-you-feel",
  ],
  companion: ["feel-it-all", "set-the-scene"],
  enthusiast: ["lets-go"],
  researcher: ["lets-go"],
  freeSpirit: ["lets-go"],
  observer: ["lets-go"],
  storyteller: ["lets-go"],
  problemSolver: ["lets-go"],
  analyst: ["lets-go"],
  connector: ["lets-go"],
  examiner: ["lets-go"],
  persister: ["lets-go"],
  planner: ["lets-go"],
};

export function miniKitsForPlayKit(playKitId: string): MiniKit[] {
  const ids = PLAY_KIT_MINI_MAP[playKitId] ?? [];
  return ids
    .map((id) => getMiniKitById(id))
    .filter((m): m is MiniKit => Boolean(m));
}

export function playKitIdsForMiniKit(miniKitId: string): string[] {
  return Object.entries(PLAY_KIT_MINI_MAP)
    .filter(([, minis]) => minis.includes(miniKitId))
    .map(([kitId]) => kitId);
}

/** Mini Kits whose official starting age falls inside a month range (for age tools). */
export function miniKitsForAgeRange(minMonths: number, maxMonths: number): MiniKit[] {
  return miniKits.filter(
    (m) => m.ageStartMonths >= minMonths && m.ageStartMonths <= maxMonths,
  );
}

/** Mini Kits recommended as the alternative at an exact age in months. */
export function miniKitsForAge(months: number): MiniKit[] {
  // The closest official starting age at or below the child's age, capped at one step back.
  const eligible = miniKits.filter((m) => m.ageStartMonths <= months);
  if (eligible.length === 0) return [];
  const maxStart = Math.max(...eligible.map((m) => m.ageStartMonths));
  return eligible.filter((m) => m.ageStartMonths === maxStart);
}
