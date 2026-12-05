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
  /** Same content depth as Play Kit toys (added 2026-12-05 image/content fix round). */
  category?: string;
  categoryEn?: string;
  /** How to play — grounded in the official PDP copy / Play Guide descriptions. */
  howToUse?: string;
  howToUseEn?: string;
  /** Developmental goal — grounded in official PDP copy. */
  developmentGoal?: string;
  developmentGoalEn?: string;
  /** Real parent feedback paraphrased from reviews/retailer ratings/parent blogs.
   *  Absent = no verifiable community feedback found (n/a) — never filled by invention. */
  parentReview?: string;
  parentReviewEn?: string;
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
      { name: "滚动游戏垫", englishName: "Roll & Go Play Mat", category: "便携游戏垫", categoryEn: "Portable play mat", howToUse: "出门前卷好塞进推车储物篮，到公园、朋友家或院子里铺开，让宝宝趴或躺在垫子上玩。指着垫子上的小动物一个个说名字，引导宝宝伸手去拍、去摸；再掀一掀响纸小翻盖，让宝宝自己发现沙沙声。", howToUseEn: "Roll it up into the stroller basket before you head out, then unroll it at the park, a friend's house, or in the yard for tummy time or back play. Name the animals one by one as your baby pats them, and lift the crinkle flap so your baby can discover the sound.", developmentGoal: "提供安全干净的地面活动空间，支持俯趴和早期语言启蒙：听大人命名、看图案、触摸不同质感。", developmentGoalEn: "Provides a safe, clean floor-play space and supports tummy time plus early language as babies hear naming, look at artwork, and feel new textures.", parentReview: "官网和 Walmart 评论里它都是全套人气第一：家长说垫子柔软有厚度、卷起来正好塞进推车篮，走到哪铺到哪；一位 Walmart 家长说宝宝会爬过去抓响纸翻盖，她讲垫子上的小动物故事，宝宝开始咿呀回应。Target 汇总也提到家长最欣赏这张可卷垫。", parentReviewEn: "It's the kit favorite in Lovevery and Walmart reviews: parents call the mat soft and padded, note it rolls up to fit a stroller basket, and take it everywhere. One Walmart parent says her baby crawls to the crinkle flap while she tells stories about the animals and the baby babbles back; Target's review summary likewise singles out the roll-up mat." },
      { name: "推车床铃", englishName: "Stroller Mobile", category: "推车挂件", categoryEn: "Stroller mobile", howToUse: "把床铃夹在推车遮阳篷或提篮把手上，高度调到宝宝能看清、伸手快够到的位置。推车散步时让它自然晃动发声，宝宝烦躁时轻轻拨一下，用轻柔的铃声把注意力拉回来。在家也可以夹到游戏垫支架或换尿布台上换着用。", howToUseEn: "Clip it to the stroller canopy or carrier handle, high enough to see clearly and almost reach. Let it sway and chime on walks, and give it a gentle nudge when your baby fusses to draw their attention back. At home it also clips to a play gym or changing table.", developmentGoal: "高对比图案加轻柔铃声同时刺激视觉和听觉，鼓励宝宝注视、追视和伸手够物。", developmentGoalEn: "High-contrast patterns plus a gentle chime stimulate vision and hearing together, encouraging looking, tracking, and reaching.", parentReview: "官网评论里家长说这个小挂件走到哪带到哪、宝宝看得入迷；Target 一位家长说散步时它是救星，宝宝会盯着看、伸手够，轻柔的铃声能让本来要闹的宝宝安静下来。夹子可拆、能换到换尿布台和游戏垫上也被点名表扬。", parentReviewEn: "Lovevery reviewers say the little hanging mobile goes everywhere and mesmerizes their babies. One Target parent calls it a lifesaver on walks — her baby watches and reaches for it and the gentle chime keeps her content — and another praises the detachable clip for moving it to a changing table or play gym." },
      { name: "卡片支架", englishName: "Standing Card Holder", category: "卡片支架", categoryEn: "Card holder", howToUse: "把黑白卡插进手风琴式支架，展开立在宝宝面前约 20–30 厘米处，正好对着趴着的宝宝的视线。俯趴时左右各放一段，让宝宝转头两边看；用完折叠收起，带出门也不占地方。", howToUseEn: "Slide black-and-white cards into the accordion holder, fan it open about 20–30 cm in front of your baby at eye level during tummy time. Angle sections to both sides so your baby turns their head left and right; fold it flat when done — it travels easily.", developmentGoal: "给俯趴提供值得抬头的看点，练颈部和躯干力量，同时鼓励左右转头扫描。", developmentGoalEn: "Gives tummy time something worth lifting the head for, building neck and trunk strength while encouraging side-to-side visual scanning.", crossoverFrom: "The Looker" },
      { name: "推车卡片夹", englishName: "Stroller Card Holder", category: "推车卡片夹", categoryEn: "Stroller card holder", howToUse: "把黑白卡装进推车卡片夹，固定在推车上宝宝正前方的位置，出门散步或坐汽车座椅时让宝宝自己看。先放简单图案的卡，宝宝看腻了再换复杂图案那几张。", howToUseEn: "Put black-and-white cards in the holder and attach it to the stroller right in your baby's line of sight for walks or car-seat time. Start with the simple patterns and swap in the complex ones when the simple cards stop holding attention.", developmentGoal: "在推车和出行场景里延续高对比视觉刺激，让宝宝在被动坐着时也有专注注视和追视的练习。", developmentGoalEn: "Keeps high-contrast visual stimulation going in the stroller and on the go, so even seated, passive time includes focused looking and tracking practice.", parentReview: "Walmart 一位家长提到，宝宝进阶到复杂黑白卡后，在推车卡片夹里依然看得津津有味；Target 评论也提到卡片在家用车里都能摆出来给宝宝看，便携性受好评。", parentReviewEn: "A Walmart parent notes that after moving up to the complex black-and-white cards, her baby still stares at them in the stroller card holder. Target reviewers also mention setting the cards up in the car, praising how portable the setup is." },
      { name: "简单与复杂黑白卡片", englishName: "Simple & Complex Black & White Cards", category: "黑白视觉卡", categoryEn: "Black & white cards", howToUse: "新生儿先用简单图案卡，放在支架里或推车卡片夹里，距脸约 20–30 厘米。等宝宝注视稳定、开始追视后，换上图案更复杂的卡增加难度。每次放 1–2 张就够，看腻了再轮换。", howToUseEn: "Start newborns on the simple-pattern cards in the standing holder or stroller holder, about 20–30 cm from their face. Once looking and tracking are steady, switch to the complex patterns to raise the challenge. One or two cards at a time is plenty; rotate when interest fades.", developmentGoal: "按新生儿视力发育的节奏，从简单到复杂提供高对比图像，练注视、追视和视觉专注。", developmentGoalEn: "Matches the pace of newborn vision development, moving from simple to complex high-contrast images to build focusing, tracking, and visual attention.", parentReview: "官网一位加拿大妈妈说她最喜欢卡片由简到繁的设计，小月龄看简单图案、长大些换复杂图案正合适；Target 评论也提到家里已有 Lovevery 黑白卡的家长乐意再添一套外出用的，并夸支架够大、能鼓励宝宝向两侧扫描。", parentReviewEn: "A Canadian mom on Lovevery's site says she loves that the cards start simple for younger babies and progress to more complex patterns. A Target reviewer who already owned Lovevery's black-and-white cards was happy to have a second on-the-go set and liked that the holder is large enough to encourage scanning to both sides." },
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
      { name: "易挂木质床铃臂", englishName: "Easy Hang Wooden Mobile Arm", category: "床铃支架臂", categoryEn: "Mobile arm", howToUse: "按说明把木质臂固定在换尿布区旁边的墙面上，确认拧紧、宝宝伸手够不到固定件。再把圆盘或毛毡球床铃挂上去，高度以宝宝躺着能正对着看为准。没有固定换尿布区的话，也可以装在游戏垫上方换着用。", howToUseEn: "Mount the wooden arm on the wall beside the changing area following the instructions, checking it's secure and hardware is out of reach. Hang the disc or felt ball mobile at a height your baby can face while lying down. No dedicated changing spot? Parents also mount it over a play gym.", developmentGoal: "把换尿布区变成一个小型游戏空间的支撑件，让视觉玩具稳定悬在宝宝上方，换尿布时有东西可看。", developmentGoalEn: "The support piece that turns the changing area into a mini play space, holding visual toys steadily overhead so there's something to look at during changes.", parentReview: "官网评论里不少家长没按官方用法装墙上：一位妈妈把它用在 Lovevery 游戏垫上方、垫子上再铺隔尿垫换尿布，宝宝被稳稳哄住；另一位说自家没有固定换尿布区，就把这套挂到别的游戏架上用，照样好用。", parentReviewEn: "Several Lovevery reviewers skipped the wall install: one mom used it over her Lovevery activity mat with a changing pad on top, keeping her baby occupied through changes, and another hung the set from a different play gym since she has no dedicated changing area — and loved it there too.", crossoverFrom: "The Looker" },
      { name: "双面床铃圆盘", englishName: "Double-Sided Mobile Disc", category: "双面视觉圆盘", categoryEn: "Double-sided visual disc", howToUse: "把圆盘挂在床铃臂上，正面黑白高对比图案朝下对着宝宝。宝宝注视稳定后翻到镜面那一面，让他看镜子里的自己。换尿布时轻轻转一下圆盘，吸引视线停留在上方。", howToUseEn: "Hang the disc from the mobile arm with the black-and-white side facing down toward your baby. Once their gaze is steady, flip it to the mirror side so they can study their own reflection. Give it a slow spin during changes to hold their attention overhead.", developmentGoal: "高对比图案促进早期视觉感知，镜面则引入自我注视，是新生儿视力从平面图案走向立体感知的第一步。", developmentGoalEn: "High-contrast patterns promote early visual perception, and the mirror introduces self-gazing — a first step from flat patterns toward depth perception." },
      { name: "毛毡球床铃", englishName: "Felt Ball Mobile", category: "毛毡球床铃", categoryEn: "Felt ball mobile", howToUse: "等宝宝看腻了黑白圆盘，换上毛毡球床铃挂在同一支臂上。换尿布或躺着玩时轻轻拨一下让球慢慢转，引导宝宝用眼睛追着彩色球移动；颜色和立体感都比黑白阶段更进一步。", howToUseEn: "When the black-and-white disc loses its magic, swap in the felt ball mobile on the same arm. Nudge it gently during changes or floor play so the balls drift and spin, and let your baby track the colors — more color and dimension than the newborn stage.", developmentGoal: "彩色立体小球的缓慢运动支持深度感知和视觉追踪，承接黑白阶段之后的视力发育。", developmentGoalEn: "The slow movement of colorful 3D balls supports depth perception and visual tracking, picking up where the black-and-white stage leaves off.", parentReview: "官网评论里一位妈妈直说彩色毛毡球是她宝宝的最爱，看着既投入又安静不闹；多位家长提到换尿布时宝宝盯着床铃看，换尿布过程明显变省心。", parentReviewEn: "One Lovevery mom says the colorful balls are her baby's favorite — engaging yet calming to look at. Multiple parents say the mobile keeps babies occupied during changes, making the whole routine noticeably easier." },
      { name: "摇铃牙胶套装", englishName: "Rattle Teether Set", category: "摇铃牙胶", categoryEn: "Rattle teether set", howToUse: "换尿布时把一只牙胶递到宝宝手里占住小手，免得他乱抓乱扭。让他自己握着摇、放嘴里啃；嵌套的小摇铃球可以取下来单独摇响，逗宝宝在两只手之间倒手传递。", howToUseEn: "During changes, hand your baby a teether to keep busy hands occupied instead of grabbing and twisting. Let them grip, shake, and mouth it; pop the nested rattle ball out to shake on its own and encourage passing it hand to hand.", developmentGoal: "好抓握的形状练抓握和双手传递，摇铃声给动作即时反馈，牙胶质地满足口欲期啃咬需求。", developmentGoalEn: "Easy-grip shapes build grasping and hand-to-hand transfer, the rattle gives instant sound feedback, and the teether texture serves mouthing needs.", parentReview: "官网评论提到摇铃可以换着玩、花样多；一位妈妈说这套的玩具还能带出门给宝宝啃咬，换尿布之外也能让他自己忙上五分钟，家长能喘口气。", parentReviewEn: "Reviewers on Lovevery's site note the rattles can be swapped around for variety. One mom adds that the pieces travel well as teethers and keep her baby busy for five minutes beyond changing time, giving parents a breather." },
      { name: "《宝宝的脸》迷你书", englishName: "'Baby Faces' Mini Book", category: "表情绘本", categoryEn: "Faces picture book", howToUse: "换完尿布或躺着玩时，把小书立在宝宝面前，一页页指着书里的宝宝表情脸慢慢看。模仿书里的表情给宝宝看，再观察他有没有回看、模仿的反应；书轻又耐啃，平时也可以塞包里带着。", howToUseEn: "Prop the mini book up in front of your baby after a change or during floor play and go through the expressive baby faces page by page. Copy a face for your baby and watch for them looking back or mirroring. It's light and durable enough to live in the diaper bag too.", developmentGoal: "真实的宝宝面孔最吸引新生儿注视，为早期社交注视和表情模仿打基础。", developmentGoalEn: "Real baby faces are what newborns most love to study, laying groundwork for early social gazing and expression mirroring." },
      { name: "玩乐指南", englishName: "Play Guide", category: "玩乐指南", categoryEn: "Play guide", howToUse: "宝宝玩其他玩具时翻一翻对应页，先按指南确认这个月龄该练什么，再照着里面的活动点子换个玩法或换个场景用同一件玩具。不用一次看完，卡住、没兴趣时回来查最有用。", howToUseEn: "Flip to the matching pages while your baby plays: check what this stage is about, then borrow an activity idea to use the same toy a new way or in a new spot. You don't need to read it cover to cover — it's most useful when play stalls.", developmentGoal: "帮家长理解当前阶段的发育重点，把玩具用对时机和方法，而不是买回来随便玩。", developmentGoalEn: "Helps parents understand the current stage's developmental focus so toys get used at the right time and in the right way, not just handed over at random." },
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
      { name: "系玩斜挎包", englishName: "Attach & Play Crossbody Bag", category: "斜挎收纳包", categoryEn: "Crossbody bag", howToUse: "出门前把配件系在包带上、尿布湿巾塞进包里，斜挎在身上。抱着宝宝或让宝宝坐在腿上时，玩具就在他手边，玩完直接收回包里，不用弯腰满地捡。包里还能顺手放下家长的卡包等小件。", howToUseEn: "Before heading out, clip the accessories to the strap and tuck diapers and wipes inside, then wear it crossbody. With your baby held or on your lap, toys sit right at their hands and go straight back in the bag — no bending to pick toys off the floor. There's room for a parent's card case too.", developmentGoal: "把家长变成可移动的游戏空间：玩具系住不落地，宝宝随时够得到，练伸手和抓握的同时家长能腾出手办事。", developmentGoalEn: "Turns the parent into a wearable play space: tethered toys don't hit the floor and stay within reach, building reaching and grasping while the parent's hands stay freer.", parentReview: "官网和 Target 评论一致夸这个概念：家长说玩具挂在斜挎包上不会掉地上、抱娃时随手就能玩，包本身还能装几片尿布和湿巾；一位 Target 家长说连爸爸都爱用这个斜挎包带全部东西出门。也有 Walmart 评论提到刚上手时系法有点绕，几分钟才搞明白。", parentReviewEn: "Lovevery and Target reviewers praise the concept: toys hang on the crossbody and don't drop, play is right there while holding the baby, and the bag itself fits a couple of diapers and wipes. One Target parent says even her husband loves carrying everything in it. A Walmart reviewer notes the setup was a little awkward to figure out at first, taking a few minutes.", note: "配件可系在斜挎包上，也可收进包里", noteEn: "Accessories attach to crossbody or can be stored inside" },
      { name: "系玩配件", englishName: "Attach & Play Accessories", category: "系挂感官配件", categoryEn: "Attachable sensory accessories", howToUse: "把丝巾、布书、有机牙胶标签和游戏镜分别系到斜挎包带上，一次挂两三件就够，隔几天轮换。宝宝坐腿上或推车里时让他自己拉丝巾、翻布书、照镜子、啃牙胶标签；玩完把配件收进包里防丢。", howToUseEn: "Clip the scarf, soft book, organic teether tags, and play mirror onto the bag strap — two or three at a time, rotated every few days. On your lap or in the stroller, let your baby pull the scarf, flip the soft book, look in the mirror, and mouth the teether tags; store them inside the bag afterward.", developmentGoal: "四种不同质感和玩法轮流刺激触觉、视觉和抓握，镜面支持自我注视，牙胶满足啃咬。", developmentGoalEn: "Four textures and play modes rotate through touch, sight, and grasping; the mirror supports self-gazing and the teether serves mouthing.", parentReview: "Target 评论里一位家长说镜子和沙沙布书是宝宝的最爱，橙色牙胶正适合啃；Walmart 评论提到丝巾和镜子能在手忙脚乱时快速安抚宝宝，而且配件都扯不下来，进嘴也不担心。", parentReviewEn: "A Target parent says the mirror and soft crinkle book are her goddaughter's favorites and the orange teether is perfect for chewing. Walmart reviewers say the scarf and mirror soothe their baby in a pinch, and that babies can't pull the pieces off the holder — reassuring since everything goes in the mouth.", note: "含围巾、布书、有机牙胶标签、游戏镜", noteEn: "Includes scarf, soft book, organic teether tags, play mirror" },
      { name: "《猫头鹰妈妈》木质书", englishName: "'Mama Owl' Wooden Book", category: "木质绘本", categoryEn: "Wooden book", howToUse: "把木质书拿在手里一页页翻给宝宝看，指着森林里的猫头鹰妈妈和小动物，用简单的拟声词配着讲。出门时装进斜挎包，餐厅等位、候诊时拿出来翻，比手机更适合占住宝宝注意力。木质书页耐摔耐啃，不用怕撕。", howToUseEn: "Hold the wooden book and turn the pages one by one, pointing at Mama Owl and the forest animals and adding simple animal sounds as you go. Pack it in the crossbody for restaurant waits and appointments — it holds attention without a screen, and the wooden pages survive drops and mouthing.", developmentGoal: "耐用的木质书页适合小手翻动，森林场景和拟声朗读支持早期语言和发声练习。", developmentGoalEn: "Durable wooden pages suit little hands, and forest scenes with sound-rich reading support early language and vocalization.", parentReview: "Target 评论称这本小猫头鹰书很可爱、适合塞进尿布包带去餐厅或串门时用；一位家长说配上手指偶讲故事特别甜，是全套里她最喜欢的组合。", parentReviewEn: "Target reviewers call the little owl book adorable and perfect to tuck in a diaper bag for restaurant outings or family visits. One parent pairs it with the finger puppet for story time and calls the combination especially sweet." },
      { name: "猫头鹰妈妈手指偶", englishName: "Mama Owl Finger Puppet", category: "手指偶", categoryEn: "Finger puppet", howToUse: "把猫头鹰手指偶套在手指上，配合《猫头鹰妈妈》木质书边讲边动手指，让猫头鹰点点头、飞一飞。用简单的话和拟声词跟宝宝对话，停下来等他咿呀回应，再接着演下一段。", howToUseEn: "Put the owl puppet on your finger and act out the 'Mama Owl' book as you read — bobbing and swooping the owl. Talk to your baby in simple words and sounds, pause for their babble back, then carry on with the story.", developmentGoal: "手指偶把朗读变成互动表演，鼓励宝宝发声、轮流对话，为早期语言交流打基础。", developmentGoalEn: "A finger puppet turns reading into interactive performance, encouraging babbling and back-and-forth vocal play that seeds early conversation.", parentReview: "Target 评论提到猫头鹰妈妈手指偶配着书讲故事很讨喜；官网评论对这套的整体评价也集中在设计可爱、不过度刺激，故事类玩具尤其受欢迎。", parentReviewEn: "A Target reviewer calls the Mama Owl finger puppet with its book 'so sweet for story time.' Lovevery's own review summary notes the books in this kit are cute and popular with children, and the kit is praised as aesthetically pleasing without being overstimulating." },
      { name: "玩乐指南", englishName: "Play Guide", category: "玩乐指南", categoryEn: "Play guide", howToUse: "宝宝玩其他玩具时翻一翻对应页，先按指南确认这个月龄该练什么，再照着里面的活动点子换个玩法或换个场景用同一件玩具。不用一次看完，卡住、没兴趣时回来查最有用。", howToUseEn: "Flip to the matching pages while your baby plays: check what this stage is about, then borrow an activity idea to use the same toy a new way or in a new spot. You don't need to read it cover to cover — it's most useful when play stalls.", developmentGoal: "帮家长理解当前阶段的发育重点，把玩具用对时机和方法，而不是买回来随便玩。", developmentGoalEn: "Helps parents understand the current stage's developmental focus so toys get used at the right time and in the right way, not just handed over at random.", parentReview: "Target 的评论汇总提到，随套的玩乐指南会给出每件玩具的互动玩法点子，家长不用自己琢磨怎么玩。", parentReviewEn: "Target's review summary notes the included play guide offers ideas for engaging with each item, so parents don't have to invent the play themselves." },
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
      { name: "点击形状玩具", englishName: "Click Shape Player", category: "按压形状玩具", categoryEn: "Press-and-pop shape toy", howToUse: "把玩具放在宝宝面前的桌面或地板上，先按给他看形状弹起来的样子，再扶着他的手指一个个按下去。等他会用单根手指按了，换个场景继续玩：餐厅等餐、候诊时拿出来，安静又占手。", howToUseEn: "Set it on the table or floor and press a shape down yourself first, then guide your baby's finger to press each one. Once single-finger pressing clicks, bring it out at restaurants and waiting rooms — quiet play that keeps hands busy.", developmentGoal: "按压和弹出练手指分离动作和手部力量，是以后捏、扣、写字等精细动作的基础。", developmentGoalEn: "Pressing and popping builds finger isolation and hand strength, foundations for later pinching, fastening, and writing.", parentReview: "官网一位妈妈说，她 16 个月大的女儿最喜欢这块可以按压的小方块；另一位说宝宝一打开盒子就自己主导玩起来，整套带去餐厅很成功。", parentReviewEn: "One Lovevery mom says the little press-in block is her 16-month-old daughter's favorite piece. Another says her toddler dove in and led the play herself the moment the box opened, and the kit was a big win at a restaurant." },
      { name: "粘转彩色转轮", englishName: "Stick & Spin Color Wheel", category: "吸盘转轮", categoryEn: "Suction spin wheel", howToUse: "把转轮的吸盘按在窗户、餐椅托盘、桌面或地板上，拨一下让它转起来给宝宝看。引导宝宝用食指自己拨、自己指颜色；出门时吸在餐厅桌面或飞机小桌板上，不占地方也不会滚走。", howToUseEn: "Press the suction base onto a window, highchair tray, table, or floor and spin it once to show your baby. Encourage them to spin it with one finger and point at colors. Out and about it sticks to restaurant tables and tray tables — no rolling away.", developmentGoal: "单指拨转练精细指尖动作和因果理解，转动的颜色提供视觉追踪和指认颜色的机会。", developmentGoalEn: "One-finger spinning builds precise finger movements and cause-and-effect understanding, while the moving colors invite visual tracking and color pointing.", parentReview: "官网评论里多位家长点名夸吸盘设计：一位妈妈说转轮吸在餐厅桌子上是全家外食的大功臣，另一位说它能吸在桌子、地板甚至餐椅上，宝宝很买账。", parentReviewEn: "Multiple Lovevery reviewers single out the suction design: one mom says the spin wheel suctioned to the restaurant table was a big win, and another loves that it sticks to a table, floor, or high chair." },
      { name: "不锈钢零食杯", englishName: "Stainless Steel Snack Cup", category: "零食杯", categoryEn: "Snack cup", howToUse: "在杯子里放几块宝宝能抓的小零食，盖上软硅胶盖，让他自己伸手穿过盖瓣把零食捏出来。先放好捏的大块零食，熟练后再换小一点的。出门时装进收纳袋，到地方直接拿出来当加餐兼玩具。", howToUseEn: "Put a few graspable snacks in the cup under the soft silicone lid and let your baby reach through the flaps to pinch them out. Start with larger, easy pieces and go smaller as skills grow. Packed in the pouch, it's a snack and a toy in one when you're out.", developmentGoal: "伸手进杯、捏出零食练双侧协调和钳形抓握，盖瓣的触感也提供触觉探索。", developmentGoalEn: "Reaching in and pinching snacks out builds bilateral coordination and the pincer grasp, and the lid flaps add tactile exploration.", parentReview: "官网的评论汇总说零食杯的实用性最受夸赞；一位家长说零食杯是很棒的加分项，整套里她特别提到它和转轮最值得。", parentReviewEn: "Lovevery's review summary says the snack cup is praised for its utility. One parent calls it a great addition and singles it out, along with the spin wheel, as a highlight of the kit." },
      { name: "沙沙纸巾", englishName: "Crinkle Tissues", category: "沙沙纸巾玩具", categoryEn: "Crinkle tissue toy", howToUse: "把沙沙纸巾递给宝宝让他自己抓、抽、揉，听纸巾的沙沙声。在车里、推车上或候诊室拿出来，安静不吵人；宝宝出牙期也可以放心让他抓着啃咬探索。", howToUseEn: "Hand your baby the crinkle tissues to grab, pull, and scrunch, listening to the sound they make. Bring them out in the car, stroller, or waiting room — quiet play that doesn't disturb anyone — and they're safe to mouth during teething.", developmentGoal: "抓握、抽拉和揉捏的动作配上沙沙声，练手部动作的同时给听觉和触觉双重感官反馈。", developmentGoalEn: "Grasping, pulling, and scrunching paired with the crinkle sound builds hand movements with combined auditory and tactile feedback.", parentReview: "官网一位爸爸说宝宝一拿到沙沙玩具就迫不及待上手；另一位妈妈说 11 个月大的儿子对全套里最上头的是沙沙牙胶纸巾类玩具，玩得最投入。", parentReviewEn: "One Lovevery dad says his baby could not wait to get her hands on the crinkle toy. Another mom says the crinkle teething tissues were the standout for her 11-month-old son, who had the most fun with them in the whole kit.", note: "盒装背面文案作 Crinkle Tissue Teether Ring，确切官网名 n/a", noteEn: "Box copy reads Crinkle Tissue Teether Ring; exact official name n/a" },
      { name: "拉链收纳袋", englishName: "Zip & Go Storage Pouch", category: "拉链收纳袋", categoryEn: "Zip storage pouch", howToUse: "把全套小玩具装进拉链袋，常驻尿布包或门口玄关，出门抓起来就走。到地方把玩具倒出来玩，回家前再让宝宝看你把东西一件件收回去，慢慢让他自己拉拉链收纳。", howToUseEn: "Keep all the small pieces zipped in the pouch, living in your diaper bag or by the door so you can grab it and go. Dump the toys out to play, and let your baby watch you put each piece back — in time they'll work the zipper themselves.", developmentGoal: "收纳本身就是练习：拉拉链练手指力量和双手配合，也帮宝宝建立物归原处的早期秩序感。", developmentGoalEn: "Storage is practice too: working a zipper builds finger strength and two-hand coordination, and putting things back plants early tidiness habits.", parentReview: "官网一位妈妈说她很感激随套的收纳袋，出门玩具有地方装；另一位说她 3 岁的大女儿一来就把这只彩色拉链袋抢去装自己的东西，可见袋子本身也受欢迎——不过这也意味着小宝宝的那只可能会被哥哥姐姐征用。", parentReviewEn: "One Lovevery mom appreciates the bag for keeping the pieces together on the go. Another says her 3-year-old immediately ran off with the colorful zippered pouch for her own things while the 11-month-old played with the rest — the pouch is a hit, though older siblings may claim it." },
      { name: "《躲猫猫》纸板书", englishName: "'Peek-a-Boo' Board Book", category: "躲猫猫纸板书", categoryEn: "Peek-a-boo board book", howToUse: "和宝宝一页页翻书，先问一句『藏在哪儿呀』，再让他自己掀开布翻盖找一找。掀开时夸张地喊『找到啦』，反复几遍后停顿一下，等宝宝主动伸手去掀。", howToUseEn: "Read page by page, asking 'where is it?' before your baby lifts the fabric flap themselves. Greet each reveal with an exaggerated 'there it is!', and after a few rounds, pause and wait for your baby to reach for the flap on their own.", developmentGoal: "掀盖找物的过程让宝宝理解物体恒常性——东西看不见也还在，同时练掀、抓的精细动作。", developmentGoalEn: "Lifting flaps to find what's hidden teaches object permanence — things exist even when unseen — while practicing lifting and grasping.", crossoverFrom: "The Inspector (book bundle)" },
      { name: "玩乐指南", englishName: "Play Guide", category: "玩乐指南", categoryEn: "Play guide", howToUse: "宝宝玩其他玩具时翻一翻对应页，先按指南确认这个月龄该练什么，再照着里面的活动点子换个玩法或换个场景用同一件玩具。不用一次看完，卡住、没兴趣时回来查最有用。", howToUseEn: "Flip to the matching pages while your baby plays: check what this stage is about, then borrow an activity idea to use the same toy a new way or in a new spot. You don't need to read it cover to cover — it's most useful when play stalls.", developmentGoal: "帮家长理解当前阶段的发育重点，把玩具用对时机和方法，而不是买回来随便玩。", developmentGoalEn: "Helps parents understand the current stage's developmental focus so toys get used at the right time and in the right way, not just handed over at random." },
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
      { name: "疾驰分拣车库", englishName: "Zoom & Sort Carport", category: "形状分拣车库", categoryEn: "Shape-sorting carport", howToUse: "两种摆法换着玩：先把车库放倒当形状分拣板，让孩子把形状块对准车库门的洞口塞进去；再立起来当停车场，把小车一辆辆开进去停好。刚开始只给一个形状，成功了再逐个增加。", howToUseEn: "Play it two ways: lay the carport on its back as a shape sorter and let your child fit shapes through the garage-door openings, then stand it upright as a parking garage and drive the cars in. Start with one shape and add more as they succeed.", developmentGoal: "放倒和立起两种形态练空间意识和问题解决，孩子要自己判断形状对不对、车停不进去是为什么。", developmentGoalEn: "The lay-flat and upright modes build spatial awareness and problem solving, as children judge which shape fits and why a car won't park.", parentReview: "官网评论普遍夸做工和多玩法：一位家长说孩子能专注玩很久，不停把车开进木质车库、试着把形状放对位置；另一位说质量出色、看得出做得用心。", parentReviewEn: "Lovevery reviewers praise the quality and versatility: one parent says it keeps his child engaged for a long time, driving cars into the wooden garage and working out where figures belong; another calls the quality superb and thoughtfully made." },
      { name: "疾驰分拣木质小车", englishName: "Zoom & Sort Wooden Cars", category: "木质小汽车", categoryEn: "Wooden cars", howToUse: "把小车放在展开的道路图上推着走，嘴里配上『呜——』的车声。进阶玩法按颜色配对：把红色车停到红色车库门前、装上同色形状块，让孩子自己找对应关系。车身大小正适合幼儿整手抓握推行。", howToUseEn: "Push the cars along the unfolded road map with a 'vroom' soundtrack. Level up to color matching: park the red car at the red garage door and load the matching shape, letting your child find the pairings. The cars are sized for whole-hand toddler grips.", developmentGoal: "推车游戏练手眼协调和假装游戏，颜色配对则引入早期数学的分类与对应概念。", developmentGoalEn: "Pushing cars builds hand-eye coordination and pretend play, while color matching introduces early math ideas of sorting and one-to-one correspondence.", parentReview: "官网评论里家长一致夸木质小车结实：一位妈妈说木头车和形状块非常耐用、好玩；另一位给 2.5 岁女儿买的家长说木质部分绝对出色、结实好玩，是她愿意推荐全套的主要原因。", parentReviewEn: "Parents consistently praise the solid wood cars: one mom calls the wooden cars and shapes sturdy with no small parts to break off, and a parent of a 2.5-year-old says the wooden cars and shapes are 'absolutely great — sturdy and fun' and the main reason she'd recommend the set." },
      { name: "疾驰分拣木质形状块", englishName: "Zoom & Sort Wooden Shapes", category: "木质形状块", categoryEn: "Wooden shapes", howToUse: "把圆柱、棱柱、立方体三块形状先单独拿出来让孩子摸一摸、认形状，再试着装进对应颜色的小车或塞进车库门。放错了不要直接纠正，让他自己转一转、换个方向再试。", howToUseEn: "Start by exploring the cylinder, prism, and cube in hand — feeling and naming the shapes — then try loading each into its matching car or garage door. When one won't fit, don't correct right away; let your child rotate it and try another way.", developmentGoal: "把三维形状和对应开口匹配，练空间意识、形状辨识和试错式问题解决，是早期数学和逻辑的底子。", developmentGoalEn: "Matching 3D shapes to their openings builds spatial awareness, shape recognition, and trial-and-error problem solving — groundwork for early math and logic.", parentReview: "官网评论提到形状块和小车一样做工扎实、没有会掉的小零件，不怕宝宝放嘴里；一位家长说孩子喜欢把小人形和形状往正确位置放，分拣玩法很耐玩。", parentReviewEn: "Reviewers note the shapes are as sturdy as the cars, with no small parts that can break off into little mouths. One parent says his son enjoys putting the pieces in their correct places, and the sorting play holds up over time.", note: "含圆柱、棱柱、立方体", noteEn: "Cylinder, prism, cube" },
      { name: "《在路上》游戏书", englishName: "'On the Road' Play Book", category: "道路图游戏书", categoryEn: "Road play book", howToUse: "先当书读：指着画面里的车和动作，用简单的动词给孩子讲『开、停、转弯』。读完把书整本展开摊平，它就变成一张道路地图，把小车放上去沿着路开，边开边把刚才的动词用出来。", howToUseEn: "First read it as a book, pointing at vehicles and actions and using simple verbs — go, stop, turn. Then unfold the whole book flat: it becomes a road map. Drive the cars along its roads and reuse the same action words in play.", developmentGoal: "一书两用：阅读引入动作词和早期语言声音，展开成地图后把语言落到假装游戏里，支持词汇和叙事的衔接。", developmentGoalEn: "Two tools in one: reading introduces action words and early language sounds, and the unfolded map carries that language into pretend play, linking vocabulary to storytelling.", parentReview: "官网一位妈妈说书展开当汽车游戏垫的设计很讨孩子喜欢，而且折起来体积小、能带着出门；但也有家长给了四星而非五星：随套的纸质轨道第一晚就撕坏了，觉得这部分偏单薄——木质部分她仍然大力推荐。", parentReviewEn: "One Lovevery mom loves that the book doubles as a play mat for driving cars on, and folds back up compactly for travel. But a parent of a 2.5-year-old docked a star: the paper track ripped the first night and felt flimsy — though she still strongly recommends the sturdy wooden cars and shapes.", note: "可展开成一张道路地图", noteEn: "Unfolds into a road map" },
      { name: "玩乐指南", englishName: "Play Guide", category: "玩乐指南", categoryEn: "Play guide", howToUse: "宝宝玩其他玩具时翻一翻对应页，先按指南确认这个月龄该练什么，再照着里面的活动点子换个玩法或换个场景用同一件玩具。不用一次看完，卡住、没兴趣时回来查最有用。", howToUseEn: "Flip to the matching pages while your baby plays: check what this stage is about, then borrow an activity idea to use the same toy a new way or in a new spot. You don't need to read it cover to cover — it's most useful when play stalls.", developmentGoal: "帮家长理解当前阶段的发育重点，把玩具用对时机和方法，而不是买回来随便玩。", developmentGoalEn: "Helps parents understand the current stage's developmental focus so toys get used at the right time and in the right way, not just handed over at random." },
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
      { name: "小镇驾驶腿上垫", englishName: "Drive Around Town Lap Mat", category: "腿上游戏垫", categoryEn: "Lap play mat", howToUse: "在安全座椅上把垫子展开摊在孩子腿上，指着垫子上的小镇场景一起认：农场、加油站、各种车和动物。掀一掀躲猫猫小翻盖找惊喜，再让软质小车沿着垫子上的路开，边开边编一句小故事。收起来折叠好放座椅旁，下次上车直接用。", howToUseEn: "In the car seat, unfold the mat across your child's lap and explore the town together — farm, gas station, vehicles, and animals. Lift the peek-a-boo flaps for surprises, then drive the soft cars along its roads while you narrate a little story. It folds away beside the seat for the next ride.", developmentGoal: "熟悉的地点和车辆场景支持词汇和叙事语言，翻盖和找物练专注，软垫形态专为安全座椅上的腿上玩设计。", developmentGoalEn: "Familiar places and vehicles grow vocabulary and narrative language, flaps reward focus, and the soft fold-up format is made for lap play in a car seat.", parentReview: "官网评论很能说明问题：一位妈妈说 6 小时车程里靠这套轮换着玩，儿子第一次跟着车垫自己发出『vroom』的车声；另一位说 20 个月的女儿在车里、餐椅上、家里到处玩它，一起讲故事让她的词汇量涨得明显。", parentReviewEn: "Reviews tell the story: on a six-hour drive, one mom rotated the kit's toys and heard her 13-month-old say 'vroom!' for the first time with the car mat. Another says her 20-month-old uses it in the car, high chair, and all over the house, and that storytelling with it is expanding her vocabulary tremendously." },
      { name: "小镇驾驶小车", englishName: "Drive Around Town Cars", category: "软质小汽车", categoryEn: "Soft cars", howToUse: "把软质小车递给孩子，让他在腿垫的路上推着走、按到数字停车位上停好。家长在旁边配音和提问：『红色车要去加油站啦，下一个数字是几？』软质车身不怕掉地上砸到人，长途坐车也能放心玩。", howToUseEn: "Hand your child the soft cars to drive along the lap mat's roads and park on the numbered spots. Narrate and prompt from the front seat: 'The red car is going to the gas station — what number comes next?' The soft bodies are safe if dropped and fine for long rides.", developmentGoal: "小手抓握推行练精细动作，沿路开车和停车配对数字、颜色，把早期数概念藏进假装游戏里。", developmentGoalEn: "Grasping and pushing builds fine motor control, while driving routes and parking on numbers and colors tucks early number concepts into pretend play.", parentReview: "官网一位妈妈说孩子喜欢把小车来回推着发出轰隆声，全套玩具都很轻便、适合带出门；另一位家长说女儿的最爱之一就是每天带小车去『洗车』，小车成了她编故事的主角。", parentReviewEn: "One Lovevery mom says her toddler loves rumbling the little cars back and forth, and that all the toys are lightweight and compact for on the go. Another says a favorite daily ritual is taking the cars to the 'car wash,' with the cars starring in her daughter's stories." },
      { name: "疾驰滑块", englishName: "Vroom & Zoom Slider", category: "滑动解压玩具", categoryEn: "Slider fidget toy", howToUse: "把滑块玩具固定在孩子手边，让他自己把小消防车、救护车沿着轨道推来推去，听滑动到位的咔哒声。手指沿着有纹理的路面描一描，安抚坐车坐不住的小手。开长途时把它作为轮换玩具之一，每隔一阵递过去换换手感。", howToUseEn: "Keep the slider within your child's reach and let them push the little fire truck and ambulance along the track, listening for the satisfying clicks. Fingers can trace the textured road to settle restless hands. On long drives, rotate it in every so often for a change of feel.", developmentGoal: "反复滑动和咔哒反馈支持自我安抚和专注玩耍，纹理路面提供触觉输入，是专为坐车场景设计的安静解压玩具。", developmentGoalEn: "Repetitive sliding with click feedback supports self-regulation and focused play, and the textured road adds tactile input — a quiet fidget made for car rides.", parentReview: "官网一位妈妈夸滑块上消防车和汽车滑动得很顺滑，是她 12 小时自驾行里孩子一直回头要玩的东西之一；Instagram 上一位儿童作业治疗师的开箱也演示了孩子把车辆滑片对着消防车和救护车图案来回配对玩。", parentReviewEn: "One Lovevery mom praises the smooth sliding of the fire truck and car slider, a piece her son kept reaching for on a 12-hour road trip. An occupational therapist's Instagram unboxing shows a child sliding the vehicle tiles back and forth to match the fire truck and ambulance pictures." },
      { name: "迷你棉布娃娃", englishName: "Mini Cotton Baby Doll", category: "迷你布娃娃", categoryEn: "Mini doll", howToUse: "把迷你娃娃当孩子的旅伴：上车时让孩子抱着它、给它系好『安全带』，配合活动书带它过一遍一天的生活——刷牙、去商店、去公园。孩子给娃娃讲故事、哄它睡觉的过程，就是在练习照顾别人。", howToUseEn: "Make the mini doll your child's travel buddy: buckle it in beside them, then walk it through its day with the activity book — brushing teeth, going to the store, visiting the park. Narrating for the doll and putting it to sleep is practice in caring for someone else.", developmentGoal: "一个可以抱着的旅伴支持假装游戏和共情发展，也帮孩子理解身体部位和日常照顾的概念，坐车时还提供情感安抚。", developmentGoalEn: "A holdable travel buddy supports pretend play and empathy, builds body awareness and caregiving concepts, and offers comfort on the road.", parentReview: "官网和 Walmart 评论里娃娃人气很高：一位妈妈用西班牙语写道，女儿一开箱就爱上了这个迷你宝宝；另一位说活动书讲的正是幼儿的一天，孩子能把娃娃的日常和自己的日常对上号，玩得很有代入感。", parentReviewEn: "The doll is a hit in Lovevery and Walmart reviews: one mom writes that her nearly-2-year-old was enchanted with her mini baby from the moment the box opened. Another says the book walks through a toddler's typical day, helping her child relate the doll's routine to her own." },
      { name: "《今天是你的日子，宝贝》活动书", englishName: "'It's Your Day, Baby' Activity Book", category: "日常活动布书", categoryEn: "Routine activity book", howToUse: "把布书摊开，带孩子一页页陪娃娃过一天：起床、刷牙、吃饭、出门。书里有可以扣的安全带扣，让孩子把娃娃放进每一页的『座位』里扣好，扣不上就多试几次。讲的时候把书里的场景和孩子自己当天做过的事对上：『你早上也刷牙了，对不对？』", howToUseEn: "Open the cloth book and walk the doll through its day page by page — waking, brushing teeth, eating, going out. The book has a working buckle: let your child set the doll into each page's 'seat' and fasten it, trying again when it resists. Link scenes to your child's own day: 'You brushed your teeth this morning too, right?'", developmentGoal: "按一天流程翻页练日常程序、先后顺序和精细动作，扣安全带的动作尤其考验手指力量和耐心。", developmentGoalEn: "Moving through a day's routine builds sequencing and fine motor skills; fastening the buckle especially tests finger strength and patience.", parentReview: "Walmart 一位家长说女儿爱极了这本配娃娃的书，安全带扣对她来说好玩又有挑战性，在车里扣了很久；书的每一页都有不同场景、能把娃娃放进对应座位的设计也被点名夸互动性强。", parentReviewEn: "A Walmart parent says her daughter loved the baby book — the buckle was super fun but still challenging and kept her occupied for a while in the car. She also praises how each page has a different scenario with a 'seat' to put the baby in, making it very interactive." },
      { name: "玩乐指南", englishName: "Play Guide", category: "玩乐指南", categoryEn: "Play guide", howToUse: "宝宝玩其他玩具时翻一翻对应页，先按指南确认这个月龄该练什么，再照着里面的活动点子换个玩法或换个场景用同一件玩具。不用一次看完，卡住、没兴趣时回来查最有用。", howToUseEn: "Flip to the matching pages while your baby plays: check what this stage is about, then borrow an activity idea to use the same toy a new way or in a new spot. You don't need to read it cover to cover — it's most useful when play stalls.", developmentGoal: "帮家长理解当前阶段的发育重点，把玩具用对时机和方法，而不是买回来随便玩。", developmentGoalEn: "Helps parents understand the current stage's developmental focus so toys get used at the right time and in the right way, not just handed over at random." },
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
      { name: "说与敲形状杯", englishName: "Say & Smash Shape Cups", category: "按压配对玩具", categoryEn: "Push-and-match toy", howToUse: "等餐时把杯子摆在餐桌或儿童餐椅托盘上，让孩子自己按压、拍打杯子玩。进阶玩法是家长转动转盘，念出转到的形状和颜色，孩子找出对应的杯子按下去。轮流转、轮流找，把等待时间变成配对游戏。", howToUseEn: "Set the cups on the table or highchair tray and let your child push and pop them independently while you wait for food. For a game, take turns spinning the wheel, call out the shape and color it lands on, and have your child find and smash the matching cup.", developmentGoal: "练习形状与颜色识别和配对，同时锻炼手部力量与按压动作的控制。", developmentGoalEn: "Builds shape and color recognition and matching, plus hand strength and control through pushing and popping.", parentReview: "Walmart 家长评价说原本担心转盘拍打游戏留不住 2 岁半的孩子，结果孩子玩得很投入，还意外发现孩子已经认识颜色和形状；另一位家长说拍打杯是全套第二受欢迎的，有时孩子就自己按压，有时全家一起转盘配对等上菜。", parentReviewEn: "Walmart reviewers say the spin-and-smash game held a 2.5-year-old's attention and revealed he already knew his colors and shapes; another parent calls the smash cups a close second favorite, used solo for pushing and popping and together for the spinning matching game while waiting for food." },
      { name: "旋转分拣滚轮板", englishName: "Spin & Sort Roller Board", category: "分拣滚轮玩具", categoryEn: "Sorting roller toy", howToUse: "把滚轮板平放在桌上，让孩子滚动、翻看板上的图案并做分拣配对。等待时家长可以指着图案提问颜色和数量，让孩子一边拨弄滚轮一边说出来。它体积小，在车里、排队或诊所候诊时也能当安抚小玩具用。", howToUseEn: "Lay the roller board flat and let your child roll and flip through its pictures while sorting and matching. While you wait, point to images and ask about colors and counting. Its small size also makes it a good fidget for the car, queues, or waiting rooms.", developmentGoal: "支持分拣、配对与早期数数，在滚动和拨弄中锻炼手指灵活性与专注力。", developmentGoalEn: "Supports sorting, matching, and early counting, with finger dexterity and focus built through rolling and flipping.", parentReview: "Walmart 评价提到滚轮板能让孩子忙着分拣，家长还借此听孩子说颜色、数数；同一位家长说那个小小的滚图玩具在车里、排队和诊所等任何等待场合都是很好的安抚玩具。", parentReviewEn: "A Walmart reviewer says the roller board kept her child busy sorting and naming colors and counting, and calls the little picture roller a great fidget toy in any waiting situation — car, line, or doctor's office." },
      { name: "《农场与食物》水画活动书", englishName: "'Farm & Food' Water Activity Book", category: "水画活动书", categoryEn: "Water activity book", howToUse: "给水画笔灌满清水，让孩子在书页上涂抹，藏着的农场和食物图案会显现出来。干了之后图案消失，可以反复再画。涂的时候顺便聊聊食物从哪里来、图里都有什么。", howToUseEn: "Fill the water pen and let your child brush it over the pages to reveal hidden farm and food pictures. The images fade as they dry, so the book can be colored again and again. Talk about where food comes from as each picture appears.", developmentGoal: "用水显色的方式认识食物来源，涂抹动作锻炼握笔与手眼协调，且完全不弄脏桌面。", developmentGoalEn: "Introduces where food comes from through mess-free water reveal, while brushing builds grip and hand-eye coordination.", parentReview: "Walmart 家长说水画书是孩子最喜欢的一件，粗笔杆好握，能专注玩很久，而且零脏乱、没有蜡笔滚下桌；官网评价也夸它注水就能用、颜色干了消失可以反复涂，比家长见过的其他水画书图案更多、更耐玩。", parentReviewEn: "A Walmart parent calls the water book her child's favorite — the chunky pen is easy to hold, it holds attention, and there is zero mess. A Lovevery reviewer adds that it refills with water, fades for reuse, and has far more little things to paint than other water books she had seen." },
      { name: "大力水画笔", englishName: "Strong Hands Water Pen", category: "水画笔", categoryEn: "Water pen", howToUse: "拧开笔身灌入清水再拧紧，交给孩子在水画书上挤压涂抹。粗笔杆需要用力握和挤，正好让小手使劲。用完倒掉余水、晾干，下次再灌。", howToUseEn: "Unscrew the pen, fill it with water, and tighten it back up. Your child squeezes and brushes it across the water activity book — the chunky barrel takes a firm grip and squeeze. Empty and air-dry it after play.", developmentGoal: "通过握、挤、涂的动作锻炼手部力量和手指控制，为日后握笔打基础。", developmentGoalEn: "Gripping, squeezing, and brushing build hand strength and finger control that support later pencil grip.", parentReview: "Walmart 家长评价特别提到这支笔粗、好握，3 岁孩子能自己拿着涂很久；官网家长也说只需给笔灌水就能反复玩，是全套里很省心的设计。", parentReviewEn: "A Walmart reviewer notes the pen is chunky and easy for her 3-year-old to hold for a good while; a Lovevery reviewer highlights that you just refill the marker with water and the pages can be recolored over and over." },
      { name: "《山姆在餐厅》纸板书", englishName: "'Sam at the Restaurant' Board Book", category: "纸板书", categoryEn: "Board book", howToUse: "上菜前和孩子一起读这本书，跟着山姆经历点餐、等待和在餐厅吃饭的全过程。读完指一指自己桌上的餐具、菜单，让孩子找找和书里一样的东西，把故事和真实场景对上。", howToUseEn: "Read it together before the food arrives, following Sam as he orders, waits, and eats at a restaurant. Then look around your own table — point out the same things Sam sees, like menus and tableware, to connect the story to real life.", developmentGoal: "用同龄孩子的故事帮幼儿提前熟悉外出就餐的流程，减少等待时的焦躁，学习餐桌场景词汇。", developmentGoalEn: "A story about a child their age previews the steps of eating out, easing waiting-time frustration and building restaurant vocabulary.", parentReview: "Walmart 家长说这本书真的改善了孩子在餐厅的表现：上菜前读一遍，孩子喜欢在桌上找出山姆看到的同样的东西；另一位家长评价说这本书和所有 Lovevery 的书一样出色。", parentReviewEn: "A Walmart parent says the book actually helped her child's restaurant behavior — they read it before food comes and he likes finding the same things Sam sees at the table. Another reviewer calls it perfect, as all Lovevery books are." },
      { name: "玩乐指南", englishName: "Play Guide", category: "家长指南", categoryEn: "Parent guide", howToUse: "先翻一遍指南，了解每件玩具的设计目的和适合的玩法。出门吃饭前对照指南挑一两个当天的玩法重点，比如今天练颜色配对，到了餐厅直接照着带玩。", howToUseEn: "Skim the guide first to learn what each plaything is designed for and how to use it. Before a meal out, pick one or two focus ideas from it — such as color matching that day — and follow them at the table.", developmentGoal: "给家长提供基于发育研究的玩法指导，帮助把零散的等待时间用在对的练习上。", developmentGoalEn: "Gives parents expert-backed guidance so short waiting moments are spent on the right kind of practice." },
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
      { name: "《莉亚娜的第一次飞行》纸板书", englishName: "'Liana's First Flight' Board Book", category: "纸板书", categoryEn: "Board book", howToUse: "出发前几天就开始读这本与达美航空合作的书，跟着莉亚娜走一遍安检、登机、起飞到降落的全过程，让机场和飞机先变熟悉。上飞机后再翻一遍，指着窗外和座位周围找书里出现过的东西。", howToUseEn: "Start reading this Delta-partnered book a few days before your trip, following Liana through security, boarding, takeoff, and landing so the airport feels familiar. Read it again on board and spot the things from the book around your seat and out the window.", developmentGoal: "用真实照片的故事提前预演飞行流程，降低幼儿对陌生环境和噪音的不安，建立对旅行步骤的预期。", developmentGoalEn: "Real-life photography previews each step of flying, reducing anxiety about new places and noises and setting expectations for the journey.", parentReview: "Walmart 上这套评价 4.7/5（55 条）；家长说这本书内容详细、信息量大，孩子很喜欢读，还会向飞行员挥手。USA Today 2026-11-08 的无屏幕礼物清单也收录了这套，特别提到这本用真实照片帮小旅客为第一次飞行做准备的书。", parentReviewEn: "The kit is rated 4.7/5 from 55 reviews on Walmart; parents call the book very detailed and informative, and one says her child loves reading it and waves at the pilot. USA Today's Nov 8, 2026 screen-free gift list also featured the kit, singling out this real-photography book for preparing little travelers for a first flight.", note: "与 Delta Air Lines 合作款；故事跟着莉亚娜坐一趟真实的达美航班", noteEn: "Delta Air Lines collaboration; the story follows Liana on a real Delta flight" },
      { name: "真实机场贴纸静电贴书", englishName: "Real Airport Sticker Cling Book", category: "静电贴活动书", categoryEn: "Sticker cling book", howToUse: "把静电贴从底板上揭下来，贴到书页的机场场景里，可以贴在小桌板上玩。贴错了直接撕下重贴，还能用水洗净恢复黏性。让孩子一边贴飞机、行李和人物，一边讲他们在做什么。", howToUseEn: "Peel the clings off the backing and place them in the airport scenes — they also stick to a tray table. Lift and reposition them freely, and wash them to restore stickiness. Have your child narrate what the planes, bags, and people are doing as they place them.", developmentGoal: "揭、贴、对齐的动作锻炼精细手指控制和双手配合，场景搭建同时支持叙事和词汇发展。", developmentGoalEn: "Peeling, placing, and aligning build precise finger control and bilateral coordination, while scene-building supports storytelling and vocabulary.", parentReview: "多位 Walmart 和官网家长都说贴纸书是孩子的最爱之一：贴纸可重复使用、容易重贴，还能水洗；一位奶奶说 21 个月的孙女最喜欢这本，书本身结实，贴纸厚实耐用、脏了也好清理。", parentReviewEn: "Multiple Walmart and Lovevery parents name the sticker book a favorite: the stickers are reusable, easy to restick, and washable. One grandmother says her 21-month-old loved it most, and another reviewer praises the durable book and thick, sturdy stickers that clean easily." },
      { name: "房屋参观开关板", englishName: "House Tour Switch Board", category: "开关忙碌板", categoryEn: "Switch busy board", howToUse: "让孩子逐个探索板上的真实生活开关、按钮和隐藏小惊喜，观察灯光和声音的因果变化。在飞机上切换到安静模式——只有灯光、没有声音，不打扰邻座。玩之前记得先装好电池。", howToUseEn: "Let your child work through the board's real-life switches, buttons, and hidden surprises, watching the lights and sounds respond. On the plane, switch it to quiet, lights-only mode for your seatmates. Remember to install batteries before the trip.", developmentGoal: "通过开关操作理解因果关系，模仿真实生活场景，锻炼手指力量与精细动作。", developmentGoalEn: "Flipping real-life switches teaches cause and effect, mirrors everyday household scenes, and builds finger strength and fine motor control.", parentReview: "家长一致说开关板是全套最受欢迎的一件：灯光、声音甚至会震动的洗衣机都很吸引孩子，安静无声模式广受好评。需要注意的是有家长提醒电池不随套附带，要提前备好；也有家长建议别提前让孩子知道有声模式，免得在飞机上切到静音后孩子不干。", parentReviewEn: "Parents consistently call the switch board the kit's favorite — lights, sounds, and even a vibrating washing machine keep kids engaged, and the no-sound option is widely praised. Caveats from reviewers: batteries are not included, and one parent advises not showing the sound mode before the flight, or your child may protest the silent button on board.", note: "安静模式，只有灯光、没有声音", noteEn: "Quiet, lights-only mode" },
      { name: "粘贴星星", englishName: "Stick & Pop Star", category: "吸盘按压玩具", categoryEn: "Suction pop toy", howToUse: "把星星吸在小桌板、窗户或任何光滑表面上，让孩子按压、拉拽、啵啵地拔下来再贴回去。下降阶段耳朵不舒服时，拿出来按一按、拉一拉转移注意力。", howToUseEn: "Stick the star to a tray table, window, or any smooth surface and let your child push, pull, and pop it off and back on. Bring it out during descent as a satisfying distraction when ears get uncomfortable.", developmentGoal: "粘、拔、按的动作锻炼手部力量和灵活性，重复的感官反馈帮助孩子在狭小空间里安静专注。", developmentGoalEn: "Sticking, pulling, and popping build hand strength and dexterity, and the repetitive sensory feedback helps a child stay calmly focused in a small space.", parentReview: "Walmart 家长说这个吸盘玩具对锻炼精细动作很好；官网一位奶奶则提到孙女一开始有点 struggle 于这个吸盘弹出玩具，但她认为这种有挑战的玩具正好练手部技能。", parentReviewEn: "A Walmart parent calls the suction cup toy great for fine motor skills. A Lovevery reviewer notes her granddaughter struggled a little with the pop suction toy at first, but valued that it challenges her motor skills." },
      { name: "玩乐指南", englishName: "Play Guide", category: "家长指南", categoryEn: "Parent guide", howToUse: "出行前翻一遍指南，按里面的建议安排每件玩具的出场时机：出发前读故事书、候机时玩贴纸、起飞下降时用开关板和星星。指南也给了每件玩具的发育背景，方便家长边玩边引导。", howToUseEn: "Read the guide before your trip and time each item as it suggests: the storybook before departure, stickers while waiting, the switch board and star during takeoff and descent. It also explains the developmental thinking behind each plaything.", developmentGoal: "给家长提供专家支持的玩法和时机指导，把飞行全程拆成几段可专注的无屏幕游戏时间。", developmentGoalEn: "Provides expert-backed guidance on what to play and when, breaking a flight into short stretches of focused, screen-free play." },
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
      { name: "颜色形状锁立方", englishName: "Color & Shape Lock Cube", category: "开锁配对玩具", categoryEn: "Lock-and-key puzzle", howToUse: "把不同颜色和形状的钥匙散放在孩子面前，让他逐把试插进对应的锁孔。插对了打开小门，露出里面的惊喜图案。试错时家长只提示颜色或形状线索，让孩子自己找到对的那把。", howToUseEn: "Scatter the color- and shape-coded keys and let your child try each one in the locks. The right key opens a door to reveal a surprise image. Offer only color or shape hints so your child finds the match through trial and error.", developmentGoal: "在试错中练习颜色与形状配对和问题解决，插拔钥匙锻炼手腕转动和精细动作。", developmentGoalEn: "Trial-and-error key fitting builds color and shape matching and problem solving, while inserting and turning keys develops wrist rotation and fine motor skills.", parentReview: "官网家长说 20 个月的儿子特别喜欢这个锁立方，玩得很投入、很推荐；Target 评价也说锁立方是全套最受欢迎的一件，孩子会一把把试钥匙直到插对，每次看到锁后面的惊喜图案都有反应。", parentReviewEn: "A Lovevery parent says her 20-month-old loves the lock cube and finds it very engaging. A Target reviewer calls it the favorite of the kit — kids keep trying keys until one fits, and the surprise picture behind each lock gets a reaction every time." },
      { name: "配对叠杯板", englishName: "Match & Stack Cup Board", category: "配对叠杯玩具", categoryEn: "Matching cup board", howToUse: "让孩子按杯子上的季节图案把杯子排好，对准底板的位置用力按下去，听到咔哒声卡紧。也可以把杯子取下来叠高、再推倒重来，排队等待时反复玩。", howToUseEn: "Have your child line up the cups by their seasonal images and press each one into the board until it clicks satisfyingly into place. Cups also come off for stacking and knocking down — repeatable play for lines and waiting rooms.", developmentGoal: "图案配对锻炼观察与分类，卡扣按压动作练习手部力量和对齐的精准控制。", developmentGoalEn: "Matching seasonal images builds observation and sorting, while the click-in pressing practices hand strength and precise alignment.", parentReview: "Target 家长评价提到很喜欢杯子卡进配对板时那种咔哒到位的手感，认为它给亲子一起练配对和动脑提供了很好的方式；官网评论中这件的单独提及不多，口碑主要来自 Target 的整套评价。", parentReviewEn: "A Target reviewer likes how the cups click into the Match & Stack Cup Board and says it gives them a fun way to practice matching and figuring things out together. Standalone mentions are otherwise scarce; praise comes mainly through Target's kit-level reviews." },
      { name: "《一起唱歌》纸板书", englishName: "'Play Songs' Board Book", category: "纸板书", categoryEn: "Board book", howToUse: "翻开书和孩子一起唱里面的经典儿歌，跟着书上的图示做配套手势和动作。唱到熟悉的段落时停下来，让孩子接唱或自己做动作，把等待时间变成合唱时间。", howToUseEn: "Open the book and sing the familiar songs together, following the playful gestures pictured on each page. Pause at favorite lines and let your child sing the next bit or do the motions — turning waiting time into sing-along time.", developmentGoal: "用熟悉的儿歌和动作发展早期语言、节奏感和模仿能力，合唱也促进亲子互动与词汇积累。", developmentGoalEn: "Familiar songs with gestures build early language, rhythm, and imitation, while singing together supports bonding and vocabulary.", parentReview: "官网家长说 18 个月的孩子特别喜欢这本书，全家一起边读边唱，书里既有熟悉的歌也有新发现，插图很美；另一位家长说唱歌书和配套小手偶是两个女儿的心头好。", parentReviewEn: "A Lovevery reviewer says her 18-month-old loves the book — they read and sing along together, enjoying the mix of familiar songs and new ones, with lovely illustrations. Another parent calls the sing-and-play book a hit with both of her girls." },
      { name: "唱歌手偶套装", englishName: "Play Songs Puppet Set", category: "手指手偶", categoryEn: "Finger puppets", howToUse: "把手指手偶套在手指上，唱《Play Songs》里的歌时让书中的角色动起来、和孩子互动。也可以让孩子自己套上小手偶，一边唱一边摆动手指演故事。", howToUseEn: "Slip the finger puppets on and bring the book's characters to life while you sing the songs from 'Play Songs.' Let your child wear the puppets too, wiggling their fingers to act out the songs themselves.", developmentGoal: "手偶表演支持想象力和叙事表达，套、动手指的动作同时锻炼手指的独立运动。", developmentGoalEn: "Puppet play supports imagination and storytelling, while putting puppets on and moving them practices individual finger movements.", parentReview: "官网多位家长提到手偶大受欢迎：有家长说小手指手偶让 5 个月大的宝宝和姐姐一起玩出了高质量亲子时间；也有家长说儿子唱最喜欢的歌时离不开这些手偶。", parentReviewEn: "Several Lovevery parents single out the puppets: one says the little finger toys let her toddler and 5-month-old share quality time together, and another says her son is a huge fan of using the puppets while singing his favorite songs." },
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
      { name: "《我难过》", englishName: "I Feel Sad (book)", category: "情绪纸板书", categoryEn: "Emotion board book", howToUse: "和孩子一起读这个关于心爱气球飞走的故事，读到主角难过时停下来，问问孩子他什么时候也难过过。把书里学到的应对办法说出来，比如抱一抱、深呼吸，再陪孩子一起试一次。", howToUseEn: "Read the story of a favorite balloon floating away together. Pause when the character feels sad and ask when your child has felt sad too. Name a coping idea from the book — a hug, a deep breath — and try it together.", developmentGoal: "帮孩子认识和命名难过这种情绪，理解失望和失去是正常感受，并初步学习应对办法。", developmentGoalEn: "Helps children recognize and name sadness, understand that loss and disappointment are normal, and begin learning ways to cope.", parentReview: "Target 家长评价说这套的四本情绪书用真实人物和贴近日常的场景讲情绪，孩子更容易认出和理解不同感受；家长会在孩子正经历某种情绪时拿出对应的书和木头小人，帮他把大感受说出来。", parentReviewEn: "Target reviewers praise the four emotion books for featuring real people and relatable everyday scenarios that make feelings easier to recognize. One parent grabs the matching book and wooden figure when her son is in a feeling, helping him put big feelings into words." },
      { name: "《我生气》", englishName: "I Feel Angry (book)", category: "情绪纸板书", categoryEn: "Emotion board book", howToUse: "读这个计划突然改变、主角生气的故事，留意书里主角是怎么让自己平静下来的。平时孩子平静时就先读一遍、练一遍里面的办法，等真的生气时再提醒他用上。", howToUseEn: "Read the story about plans suddenly changing and the frustration that follows, noticing how the character calms down. Read and practice the strategies while your child is calm, then prompt them when real anger shows up.", developmentGoal: "帮孩子理解生气和挫败的来源，认识到愤怒可以被管理，学习在情绪中调节自己的初步策略。", developmentGoalEn: "Helps children understand where anger and frustration come from, that anger can be managed, and first strategies for self-regulation.", parentReview: "Target 家长说全家会用这些书里的应对策略和情节来演不同的场景；另一位家长说这些讲开心、难过、生气等情绪的书是整套里她最喜欢的部分之一。", parentReviewEn: "A Target reviewer says the family uses the strategies and storylines from the books to play out different scenarios. Another parent names the books covering happy, sad, angry, and more among her favorite parts of the kit.", note: "美国开箱实拍中同书作 I Feel Mad，美版确切书名 n/a", noteEn: "Seen as 'I Feel Mad' in a US unboxing; exact US title n/a" },
      { name: "《我害怕》", englishName: "I Feel Scared (book)", category: "情绪纸板书", categoryEn: "Emotion board book", howToUse: "读主角站在高高滑梯顶端害怕的故事，和孩子聊聊害怕时身体的感觉——心跳快、手心出汗。再问问孩子他怕什么、站在滑梯上时可以怎么做，让他知道害怕也可以一步步面对。", howToUseEn: "Read the story of facing a big fear at the top of a tall slide, and talk about what fear feels like in the body — a fast heartbeat, sweaty palms. Ask what scares your child and what they could do at the top of the slide, showing fear can be faced step by step.", developmentGoal: "帮孩子识别害怕的身体信号，理解害怕是正常情绪，学习鼓起勇气面对恐惧。", developmentGoalEn: "Helps children notice the body signals of fear, see fear as a normal emotion, and learn to face scary moments with courage.", parentReview: "官网和 Target 的整套评价普遍认可这四本情绪书的写法：有家长说故事写得好、情绪娃娃设计得好；也有家长说书里的策略和情节会被全家拿来演练不同场景。具体到害怕这一本的单独评价未查到。", parentReviewEn: "Kit-level reviews on Lovevery and Target praise the four books' writing and design, and families report acting out their strategies and storylines. No standalone review specific to the scared book was found." },
      { name: "《我开心》", englishName: "I Feel Happy (book)", category: "情绪纸板书", categoryEn: "Emotion board book", howToUse: "在孩子心情好时读这本开心的书，指着书里孩子的笑脸问问他开心时是什么感觉、因为什么开心。把开心和另外三本的情绪放在一起读，让孩子对比不同表情和身体状态。", howToUseEn: "Read the happy book when your child is in a good mood, pointing at the smiling faces and asking what happy feels like and what caused it. Read it alongside the other three emotion books so your child can compare expressions and body cues.", developmentGoal: "帮孩子识别和命名开心这种积极情绪，学会表达喜悦，并通过对比建立四种基本情绪的整体认知。", developmentGoalEn: "Helps children recognize and name happiness, express joy, and — by contrast with the other books — build an overall map of the four basic emotions.", parentReview: "Target 家长说这套书涵盖开心、难过、生气等不同情绪是她最喜欢的设计之一，书里是真实人物和日常场景，儿子正在学习辨认和表达情绪，这些书是很有用的工具。具体到开心这一本的单独评价未查到。", parentReviewEn: "A Target parent names the books covering happy, sad, angry, and more as a favorite feature, noting the real people and everyday scenarios make them a helpful tool as her son learns to identify and express emotions. No standalone review of the happy book alone was found." },
      { name: "点击切换表情娃娃", englishName: "Click & Switch Emotion Dolls", category: "表情娃娃", categoryEn: "Emotion dolls", howToUse: "让孩子点击、转动娃娃的头，切换开心、难过、生气、害怕等不同表情。家长先转出一种表情让孩子猜是什么感受，再让孩子转出自己现在的感受，配上对应的情绪书一起聊。", howToUseEn: "Let your child click and turn the dolls' heads to switch between happy, sad, angry, and scared faces. You show a face and your child guesses the feeling; then your child sets a doll to how they feel right now, paired with the matching book.", developmentGoal: "用可切换的表情直观展示情绪会变化、不是永久的，帮助孩子识别表情、命名感受并发展共情。", developmentGoalEn: "Switchable faces show concretely that feelings change and are not permanent, helping children read expressions, name feelings, and build empathy.", parentReview: "Target 家长说这组娃娃是展示情绪会变、感受不是永久的好工具：孩子平静时先对照娃娃练应对策略，真的有情绪时就能用上；官网家长也说女儿会指着每个娃娃的脸问个不停，全家靠它开启情绪对话。", parentReviewEn: "A Target reviewer calls the dolls a great way to show feelings change and emotions are not permanent — practicing calming strategies on the doll while calm, then using them in real moments. A Lovevery parent says her daughter asks about each doll's face and uses them to talk about emotions." },
      { name: "轮流滑梯躲藏玩具", englishName: "Take Turns Slide & Hide", category: "轮流游戏玩具", categoryEn: "Turn-taking toy", howToUse: "把表情娃娃放在滑梯顶上轮流滑下来，一个孩子滑完换下一个。滑梯下面有躲藏的小空间和可以偷看的小窗，让娃娃藏起来再找出来，把等轮次的时间也变成游戏。", howToUseEn: "Send the emotion dolls down the slide one at a time, taking turns. Use the hiding space and peek-through window under the slide to hide a doll and find it again, so even waiting for a turn stays playful.", developmentGoal: "在轮流滑滑梯的规则中练习等待、轮流和分享，躲藏玩法支持物体恒存和假装游戏。", developmentGoalEn: "Taking turns on the slide practices waiting, turn-taking, and sharing, while the hide-and-seek space supports object permanence and pretend play.", parentReview: "官网家长说孩子们很喜欢滑梯下面可以偷看的小窗；另一位家长说她的小儿子一上手就特别喜欢娃娃的机关和滑梯下藏身的空间，正好呼应他自己在游乐场没把握时想躲起来的习惯。", parentReviewEn: "A Lovevery reviewer says her kids love that the slide has a window to peek through underneath. Another parent says her son loved the hidden space under the slide, which resonated with his own habit of hiding when he feels unsure at the playground." },
      { name: "练习分享滑板车", englishName: "Practise Sharing Scooter", category: "分享练习玩具", categoryEn: "Sharing scooter toy", howToUse: "让表情娃娃骑上这辆带真轮子的小滑板车推着走。两个孩子一起玩时，约定一人推一段路再交给另一个人，把分享和轮流变成具体的动作练习。", howToUseEn: "Set an emotion doll on the little scooter — it has real rolling wheels — and push it along. With two children, agree that one pushes it part of the way, then hands it over, turning sharing and turn-taking into a concrete routine.", developmentGoal: "通过轮流骑推滑板车练习分享与轮流，推行动作锻炼手眼协调和因果理解。", developmentGoalEn: "Taking turns with the scooter practices sharing and turn-taking, while pushing it along builds hand-eye coordination and cause-and-effect understanding.", parentReview: "官网家长特别提到滑板车有真的轮子、孩子们很喜欢；也有家长发现 Observer 套装里的木头情绪娃娃正好能放上这辆滑板车和跷跷板，新旧套装可以混着玩。", parentReviewEn: "A Lovevery reviewer highlights that the scooter has real wheels, which her kids love. She also found the wooden emotion dolls from The Observer Play Kit fit the scooter and seesaw, so older kits mix in with this one.", note: "欧版拼写 Practise；美版原文 n/a", noteEn: "EU spelling 'Practise'; US wording n/a" },
      { name: "合作跷跷板", englishName: "Work Together Teeter Totter", category: "合作跷跷板", categoryEn: "Teeter totter", howToUse: "把两个表情娃娃分别放在跷跷板两端，让孩子试着让两边一起动起来：一端下去另一端就上来。两个孩子玩时一人管一端，必须配合节奏才能玩得顺，顺势聊聊合作。", howToUseEn: "Place an emotion doll on each end of the teeter totter and let your child discover that when one side goes down, the other comes up. With two children, each controls one end and they must coordinate to keep it moving — a natural opening to talk about working together.", developmentGoal: "跷跷板的两端联动直观展示合作与平衡，练习因果关系、节奏配合和社交协商。", developmentGoalEn: "The linked ends of the seesaw show cooperation and balance in action, practicing cause and effect, coordination, and social negotiation.", parentReview: "官网家长说 5 岁的孩子把娃娃连同滑梯、跷跷板和 Connector 套装的玩具拼在一起玩；Target 评价也提到这套里带一辆滑板车、一个木头跷跷板和一个滑梯，是可爱的一组游乐场配件。跷跷板单独的细评未查到。", parentReviewEn: "A Lovevery parent says her 5-year-old combined the figurines, slide, and seesaw with pieces from The Connector Play Kit. A Target reviewer lists the scooter, wooden teeter totter, and slide as a cute little playground set. No detailed standalone review of the teeter totter was found." },
      { name: "玩乐指南", englishName: "Play Guide", category: "家长指南", categoryEn: "Parent guide", howToUse: "先读指南里关于社交情绪学习的部分，了解每本书和每个游乐场配件对应的练习重点。日常孩子出现大情绪时，翻到对应页，照着里面的说法和娃娃、书一起帮孩子复盘感受。", howToUseEn: "Start with the guide's social-emotional learning section to see what each book and playground piece is meant to practice. When big feelings hit, open the matching page and use its language with the dolls and books to talk the feeling through.", developmentGoal: "给家长提供情绪教练式的引导话术和玩法思路，把情绪教育落到每天的具体场景里。", developmentGoalEn: "Gives parents emotion-coaching language and play ideas so emotional learning lands in everyday moments.", parentReview: "官网家长 Anna S. 评价说带不同表情的水滴娃娃设计很巧妙，能展示情绪如何变化，她也很喜欢指南里给出的玩法点子；指南本身的更多单独评价未查到。", parentReviewEn: "Lovevery reviewer Anna S. calls the emotion-drop dolls a clever way to show how emotions change and says she loves the ideas in the play guide. Further standalone reviews of the guide itself were not found." },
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
      { name: "小熊栖息地讲故事场景", englishName: "Bear Habitat Storytelling Scene", category: "故事场景垫", categoryEn: "Storytelling play scene", howToUse: "拉开拉链展开这个迷你小熊栖息地，让小熊钻进洞穴、穿过瀑布、在河里抓鱼，孩子一边摆一边编故事。玩完把配件收进去拉上拉链就能带走，在车里或别人家也能随时打开玩。", howToUseEn: "Unzip the mini bear habitat and let the bears hide in their cave, walk through the waterfall, and catch fish while your child narrates the story. Zip everything back inside for travel, and open it up again in the car or away from home.", developmentGoal: "开放式场景搭建发展叙事能力和想象力，摆弄小配件锻炼精细动作，便携设计支持随时随地的假装游戏。", developmentGoalEn: "Open-ended scene play builds storytelling and imagination, arranging small pieces practices fine motor skills, and the zip-up design supports pretend play anywhere.", parentReview: "官网家长说孩子喜欢探索这块自然主题游戏垫、布置场景细节，6 岁的哥哥也被吸引一起玩；另一位家长夸小熊栖息地的细节做得用心。", parentReviewEn: "A Lovevery reviewer says her 3-year-old loved exploring the nature mat and arranging the scene, and another parent — whose 6-year-old also joined in — praises the special details in the bear habitat.", note: "可拉链收起，方便外出携带", noteEn: "Bear Habitat zips up for easy on-the-go play" },
      { name: "真实动物贴纸静电贴书", englishName: "Real Animals Sticker Cling Book", category: "静电贴活动书", categoryEn: "Sticker cling book", howToUse: "让孩子把真实动物静电贴揭下来，贴到书页的场景里布置自己的动物世界，贴错撕下来重贴。贴的时候说出动物名字和它住在哪里，把贴纸游戏变成讲故事。", howToUseEn: "Have your child peel the real-animal clings and place them into the book's scenes to build their own animal world, lifting and repositioning freely. Name each animal and where it lives as they stick, turning sticker play into storytelling.", developmentGoal: "揭贴动作锻炼手指的精准控制和双手配合，用真实动物形象支持自然认知和词汇积累。", developmentGoalEn: "Peeling and placing build precise finger control and bilateral coordination, while real animal images support nature knowledge and vocabulary.", parentReview: "官网家长 Laura 说贴纸书是全套最大热门，27 个月的孩子能玩很久，贴纸质量好——她买过其他号称可重复使用的贴纸根本不好用，这本不一样；另一位家长带 13 个月的双胞胎在自驾路上用它，厚贴纸好抓握、耐造。", parentReviewEn: "Lovevery reviewer Laura calls the sticker book the biggest hit — it kept her 27-month-old busy for a long time and the stickers are genuinely good quality, unlike other 'reusable' stickers that did not work. Another parent used it on a road trip with 13-month-old twins, praising the thick, durable stickers for little hands." },
      { name: "木质角色拼搭", englishName: "Wooden Character Creator", category: "木质拼搭玩具", categoryEn: "Wooden mix-and-match puzzle", howToUse: "转动这个木质方块拼搭的各段，把不同角色的头、身体和装扮错位组合，拼出搞笑的新角色。让孩子先拼一个完整的，再故意拼错位，全家一起笑一笑、猜猜这是谁。", howToUseEn: "Twist the segments of this wooden block puzzle to mix and match heads, bodies, and costumes into funny new characters. Have your child first build a complete character, then deliberately scramble it and guess together who it could be.", developmentGoal: "转动拼搭锻炼手腕灵活性和双手配合，角色组合激发想象力和幽默感，也练习整体与部分的概念。", developmentGoalEn: "Twisting and aligning the blocks builds wrist flexibility and two-handed coordination, while character mixing sparks imagination, humor, and part-whole understanding.", parentReview: "官网家长 Anna I. 说 3 岁女儿喜欢在这个木质旋转拼搭上配对角色；整套评价里这件的单独提及较少，家长的夸奖更多集中在贴纸书和小熊场景上。", parentReviewEn: "Lovevery reviewer Anna I. says her 3-year-old enjoyed matching the characters on the wooden spinning puzzle. Standalone mentions are otherwise limited, with most praise in kit reviews going to the sticker book and bear scene." },
      { name: "《和尼尔一起数数》纸板书", englishName: "'Count with Neal' Board Book", category: "纸板书", categoryEn: "Board book", howToUse: "和孩子一页页翻这本找一找、数一数的书，在真实生活照片里找出指定物品并一起数到 12。数的时候让孩子用手指逐个点着数，数错了就重来一遍。", howToUseEn: "Flip through this find-and-count book together, spotting the target objects in real-life photos and counting up to 12. Have your child point to each item as they count, and start the page over when the count goes off track.", developmentGoal: "在真实照片中练习 1 到 12 的数数、一一对应和专注寻找，建立早期数学概念。", developmentGoalEn: "Counting real-life photos to 12 practices one-to-one correspondence and focused searching, building early math concepts.", parentReview: "官网家长 Anine 说这本书很美，自然地引入了早期数学概念，她和 6 岁的孩子都喜欢；其余家长对这本书的单独评价不多，多为整套层面的好评。", parentReviewEn: "Lovevery reviewer Anine calls it a beautiful book that naturally introduces early math concepts, enjoyed even by her 6-year-old. Other mentions are mostly at the whole-kit level rather than for this book alone.", note: "Walmart 文案作 'Counting with Neal'，以官网为准", noteEn: "Walmart copy reads 'Counting with Neal'; official PDP wording shown here" },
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
      { name: "出发吧腿上桌", englishName: "Let's Go! Lap Desk", category: "便携活动桌", categoryEn: "Portable lap desk", howToUse: "在车里或沙发上拉开这张腿上桌：面板上可以画画、摆角色磁贴，还能插塑料积木搭东西。玩完把小配件收进桌内、拉上拉链，整张桌拎着就走，不怕零件散落。", howToUseEn: "Unzip the lap desk in the car or on the couch: draw on the surface, arrange the character magnets, or build with plastic bricks on the building plate. When done, store the pieces inside and zip it shut so nothing gets left behind.", developmentGoal: "一块多用的活动面支持绘画、磁贴叙事和搭建，培养独立游戏能力、创造力和出行时的专注力。", developmentGoalEn: "One multi-use surface supports drawing, magnet storytelling, and building, encouraging independent play, creativity, and focus on the go.", parentReview: "官网家长评价很丰富：有人把它用在家庭教学里搭积木拼图案、用磁贴编故事、练写字；有人在自驾路上提前给了孩子，积木板和乐高得宝完全兼容，孩子搭塔玩得开心；低屏幕家庭的家长说所有东西都能收进袋里、不会落下东西，在车里、餐厅和诊所都好用。", parentReviewEn: "Lovevery reviewers use the lap desk for homeschool building and pattern work, magnet-tile stories, and writing practice. One parent gave it early for a road trip and notes the block plate works perfectly with Duplos; a low-screen-time parent loves that everything fits in the pouch, keeping her son busy in the car, at restaurants, and at the doctor.", note: "内含绘画、角色磁贴、用塑料积木搭建等玩法；可拉链收起存放", noteEn: "Includes drawing, character magnets, and building with plastic bricks; lap desk zips up and stores ways to play" },
      { name: "摇一摇找一找管", englishName: "Shake & Search Tube", category: "找一找摇摇管", categoryEn: "Search-and-find tube", howToUse: "转动管子底座选定一个要找的图案，然后摇晃管子，在里面的填充物中把目标图案找出来。可以自己玩，也可以两人轮流出题、轮流摇着找，比比谁先找到。", howToUseEn: "Twist the base to select a target image, then shake the tube until that image surfaces from the fill. Play solo, or take turns setting the challenge and shaking to find it, racing to spot it first.", developmentGoal: "摇晃寻找锻炼视觉搜索、专注力和耐心，转动底座和摇管的动作练习手部力量与协调。", developmentGoalEn: "Shaking and searching build visual scanning, focus, and patience, while twisting the base and shaking the tube practice hand strength and coordination.", parentReview: "官网评价有正有反：一位家长说 3 岁儿子对这个找一找摇摇管特别感兴趣；另一位家长则说这是全套里唯一一件她家孩子不感兴趣的，她更喜欢活动板本身。买前可留意孩子对寻宝类玩法的偏好。", parentReviewEn: "Lovevery reviews are mixed: one parent says her 3-year-old was super interested in the seek-and-find shaker, while another says the shaker was the only piece her toddler was not interested in, though she loves the activity board and its storage. Worth noting if your child is not into search-and-find play." },
      { name: "颜色分类磁贴迷宫", englishName: "Color Sort Magnet Maze", category: "磁力迷宫", categoryEn: "Magnet maze", howToUse: "用磁力笔吸住小球，沿着迷宫轨道把不同颜色的球分别送到对应颜色的区域。内置转盘会把球送上路，路线走不通时换条路再试，让孩子自己摸索。", howToUseEn: "Use the magnetic wand to guide the balls along the maze tracks, delivering each color to its matching zone. The built-in spinner sends the balls on their way; when a route fails, let your child backtrack and find another path.", developmentGoal: "磁力运球练习颜色分类、手眼协调和精细动作控制，走迷宫的过程培养专注、耐心和问题解决。", developmentGoalEn: "Guiding balls by color builds color sorting, hand-eye coordination, and fine motor control, while maze-solving develops focus, patience, and problem solving.", parentReview: "官网家长说颜色分类磁力迷宫是全家的最爱之一，彩虹配色很受欢迎；另一位家长说迷宫对她 3 岁的儿子有点难，但他最后自己琢磨出来了，成就感很足。", parentReviewEn: "A Lovevery reviewer calls the Color Sort Magnet Maze a family favorite, helped by the rainbow colors. Another parent says the maze was a bit challenging for her 3-year-old but he figured it out — a satisfying bit of persistence." },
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
      { name: "随时活动垫", englishName: "Anytime Activity Mat", category: "感官探索", categoryEn: "Sensory exploration", howToUse: "把垫子铺在地板上，让宝宝躺着或趴着玩；垫子上有不同质感的区域，轻轻拉动、按压给宝宝看，再把摇铃挂件放在宝宝手边引导抓握。出门时卷起来带走，在奶奶家、草地上都能铺开用。", howToUseEn: "Spread the mat on the floor for back or tummy time. Show your baby the different textures by pressing and pulling them yourself, then place the rattle attachments within reach to invite grasping. It rolls up for travel, so you can recreate the same play space at grandma's house or on the grass.", developmentGoal: "用对比鲜明的图案和多种触感刺激新生儿的视觉与触觉，为趴卧练习和伸手抓握打基础。", developmentGoalEn: "High-contrast patterns and varied textures stimulate a newborn's vision and sense of touch, laying the groundwork for tummy time and reaching.", parentReview: "官网评论里多位家长最爱这块主垫：有人说宝宝很喜欢垫子，也有人说它能和 Play Gym 等其他套装搭配着用，配件之间不浪费。（来源：Lovevery 官网 PDP 评论）", parentReviewEn: "PDP reviewers single out the mat as the favorite piece: one parent says their baby loves the playmat, and another notes the accessories pair well with other sets including the Play Gym. (Source: Lovevery PDP reviews)" },
      { name: "高对比度木质书", englishName: "High-Contrast Wooden Book", category: "视觉追踪", categoryEn: "Visual tracking", howToUse: "把木书立在宝宝面前约 20–30 厘米处，正对宝宝的视线，慢慢翻页让宝宝看黑白图案。趴卧时把书立在垫子前方，能鼓励宝宝抬头多撑一会儿。", howToUseEn: "Stand the wooden book about 20–30 cm in front of your baby, right in their line of sight, and turn the pages slowly so they can study the black-and-white images. During tummy time, prop it ahead of the mat to encourage longer head lifting.", developmentGoal: "新生儿早期只能分辨高对比图案，这本书针对性地支持视觉发育和专注力萌芽。", developmentGoalEn: "Newborns can only make out high-contrast images at first; this book directly supports early vision development and emerging focus.", parentReview: "官网评论摘要提到，套装里的这本书是不少家长的心头好，整体被评价为适合旅行携带的小套装。（来源：Lovevery 官网 PDP 评论摘要）", parentReviewEn: "The PDP review summary notes that customers love the book included in the set and find the mini kit perfect for travel. (Source: Lovevery PDP review summary)" },
      { name: "黑白墙贴", englishName: "Black & White Wall Decals", category: "视觉刺激", categoryEn: "Visual stimulation", howToUse: "把黑白贴纸贴在换尿布台旁边的墙上或游戏区墙面，高度与宝宝躺着时的视线齐平。换尿布、趴卧时宝宝自然会盯着看，不需要额外互动。", howToUseEn: "Stick the decals on the wall beside the changing table or in the play area, at the height of your baby's gaze when lying down. Your baby will naturally fixate on them during changes and tummy time — no extra interaction needed.", developmentGoal: "让日常护理场景也变成视觉练习，延长宝宝主动注视和抬头的时间。", developmentGoalEn: "Turns everyday care moments into visual practice, extending the time your baby spends actively looking and lifting their head." },
      { name: "彩虹摇铃环", englishName: "Rainbow Rattle Link", category: "抓握摇铃", categoryEn: "Grasp & rattle", howToUse: "先在宝宝耳边轻轻摇响，再放到宝宝手边让小手去够、去抓；也可以把摇铃环扣在垫子或婴儿车上。宝宝抓到后摇一摇，让宝宝把动作和声音联系起来。", howToUseEn: "Shake it gently near your baby's ear first, then place it by their hand so they can reach and grasp for it; the link can also clip onto the mat or stroller. When they grab it, shake together so they connect their movement with the sound.", developmentGoal: "鼓励伸手和抓握这两个早期精细动作的起点，同时建立最简单的因果感：我动，它响。", developmentGoalEn: "Encourages reaching and grasping — the starting point of early fine motor skills — while building a first sense of cause and effect: I move, it makes noise.", parentReview: "官网有家长反馈自家宝宝对这只摇铃兴趣一般，觉得声音和形态不如套装里的袜子摇铃过瘾；也有家长整体评价套装质量好、适合分享给宝宝玩。（来源：Lovevery 官网 PDP 评论）", parentReviewEn: "One PDP reviewer found their baby less interested in this rattle, feeling its sound and form factor were less satisfying than the rattle socks; other parents praise the kit's quality overall. (Source: Lovevery PDP reviews)" },
      { name: "玩乐指南", englishName: "Play Guide", category: "家长指南", categoryEn: "Parent guide", howToUse: "先按宝宝当前月龄翻到对应章节，挑一个游戏照着做：把玩具放在宝宝够得着的位置，先示范一次，再留时间让宝宝自己探索。宝宝没兴趣时不用硬玩，隔几天换个场景再试。指南里还有每个阶段的发育里程碑和专家提示，适合喂奶、换尿布的碎片时间翻看。", howToUseEn: "Start with the chapter for your baby's current age and pick one activity to try: place the toy within reach, demo it once, then leave time for your baby to explore on their own. If they're not interested, don't force it — try again in a different setting in a few days. The guide also covers milestones for each stage and expert tips, and it's easy to dip into during feeds or diaper changes.", developmentGoal: "帮家长把玩具用对、用满：了解这个阶段宝宝在发展什么、为什么这样玩有效，减少买了不会用的浪费。", developmentGoalEn: "Helps parents use each toy well: what your baby is developing at this stage, why each activity works, and how to get full value out of the kit instead of letting it sit unused." },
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
      { name: "摇滚不倒翁", englishName: "Shake & Roll Wobbler", howToUse: "让宝宝抓握摇晃听声音；它还可以拆开、再拼回原样，放在地上会朝着意想不到的方向滚动，吸引宝宝伸手和爬过去追。", howToUseEn: "Let your baby grasp and shake it for sound; it also comes apart and shapes back together, and rolls off in unexpected directions to encourage reaching and chasing.", developmentGoal: "锻炼抓握和手部灵活性；滚动轨迹不可预测，激发宝宝的追视、伸手和爬行欲望，同时理解因果关系。", developmentGoalEn: "Builds grasping and dexterity, while its unpredictable rolling sparks visual tracking, reaching, and early crawling — plus cause and effect.", parentReview: "新版 Senser 新增的玩具，替代了原来的游戏袜子；能拆、能拼、能追着玩，玩法丰富得多。", parentReviewEn: "New to The Senser, replacing the Play Socks — far more play value, with take-apart, reshape, and chase play.", category: "大运动追爬", categoryEn: "Gross motor / chasing" },
      { name: "探索积木", englishName: "More to Explore Building Blocks", category: "感官积木", categoryEn: "Sensory blocks", howToUse: "把软积木散放在宝宝前方的垫子上，每块里藏了不同的小机关：响纸、摇铃、丝带、躲猫猫小洞。先一块块拿给宝宝捏、摇、听，再把积木放在稍远处，鼓励宝宝滚过去、爬过去拿。边玩边说出积木上的图案和新词。", howToUseEn: "Scatter the soft blocks on the mat in front of your baby — each hides a different surprise: crinkle paper, a rattle, ribbons, or a peekaboo hole. Hand them over one at a time to squeeze, shake, and listen to, then place a block a little farther away to encourage rolling and crawling toward it. Name the pictures and new words as you play.", developmentGoal: "软积木的不同质感和声音支持双手探索和感官发展，放在远处拿取的过程直接练滚、撑、爬等大运动。", developmentGoalEn: "The blocks' varied textures and sounds support two-handed exploration and sensory development, and retrieving them from a distance builds rolling, pushing up, and crawling.", parentReview: "官网评论里家长对软积木评价很高：双胞胎家长说四块积木各有机关——一块有响纸躲猫猫洞、一块有摇铃和丝带，是女儿们的最爱；也有家长说软积木能陪宝宝长大、一直留在玩具轮换里。（来源：Lovevery 官网 PDP 评论）", parentReviewEn: "PDP reviewers rate the soft blocks highly: a twin parent describes four blocks with different features — a peekaboo hole with crinkle insert, a rattle with ribbons — as her daughters' favorites, and another says the blocks will grow with the baby in their toy rotation. (Source: Lovevery PDP reviews)" },
      { name: "抓握旋转硅胶牙胶", englishName: "Grasp & Turn Silicone Teether", category: "口欲与抓握", categoryEn: "Teething & grasping", howToUse: "把牙胶递到宝宝手里，让宝宝双手握住、转着玩，出牙期直接放嘴里咬。硅胶材质好清洗，日常用温和肥皂水洗净晾干即可。", howToUseEn: "Hand the teether to your baby to hold with both hands and turn over and over; during teething, let them chew on it directly. The silicone washes easily with mild soapy water.", developmentGoal: "好抓握的形状练双手配合和中线抓握，同时满足出牙期的啃咬需求。", developmentGoalEn: "Its easy-to-grasp shape builds two-handed coordination and midline grasping while satisfying the urge to chew during teething." },
      { name: "《我一直爱你》纸板书", englishName: "'I Love You All the Time' Board Book", howToUse: "抱着宝宝一起阅读，用温柔的声音读出书里的文字。可以指着书中的宝宝图片，告诉自己的宝宝：‘看，就像妈妈/爸爸爱你一样！’ 这本书很适合在睡前阅读，给宝宝带来安全感。", howToUseEn: "Hold your baby while you read together, using a gentle voice to read the words in the book. You can point to the pictures of the babies in the book and say to your own baby, ‘Look, just like Mommy/Daddy loves you!’ This book is perfect for bedtime reading to give your baby a sense of security.", developmentGoal: "这本书通过重复的句式和温馨的画面，帮助宝宝建立情感认知和安全感。同时，亲子共读也能促进宝宝的语言发展和亲子关系。", developmentGoalEn: "Through repetitive phrases and warm illustrations, this book helps your baby develop emotional awareness and a sense of security. Reading together also promotes your baby's language development and strengthens the parent-child bond.", parentReview: "家长们普遍认为这本书非常温馨感人，能有效安抚宝宝的情绪。书中的真实宝宝照片很受小读者欢迎。很多家长表示，这本书已经成为他们和宝宝睡前故事时间的必选读物。", parentReviewEn: "Parents generally find this book to be very warm and touching, and effective at soothing their babies. The real photos of babies in the book are a big hit with little readers. Many parents say this book has become a must-read during their bedtime story routine with their baby.", category: "亲子共读", categoryEn: "Shared reading", crossoverFrom: "The Inspector" },
      { name: "玩乐指南", englishName: "Play Guide", category: "家长指南", categoryEn: "Parent guide", howToUse: "先按宝宝当前月龄翻到对应章节，挑一个游戏照着做：把玩具放在宝宝够得着的位置，先示范一次，再留时间让宝宝自己探索。宝宝没兴趣时不用硬玩，隔几天换个场景再试。指南里还有每个阶段的发育里程碑和专家提示，适合喂奶、换尿布的碎片时间翻看。", howToUseEn: "Start with the chapter for your baby's current age and pick one activity to try: place the toy within reach, demo it once, then leave time for your baby to explore on their own. If they're not interested, don't force it — try again in a different setting in a few days. The guide also covers milestones for each stage and expert tips, and it's easy to dip into during feeds or diaper changes.", developmentGoal: "帮家长把玩具用对、用满：了解这个阶段宝宝在发展什么、为什么这样玩有效，减少买了不会用的浪费。", developmentGoalEn: "Helps parents use each toy well: what your baby is developing at this stage, why each activity works, and how to get full value out of the kit instead of letting it sit unused.", parentReview: "官网有家长专门夸随盒的小册子：给了很多这个阶段的提示和引导方法，能帮家长更好地陪宝宝练爬。（来源：Lovevery 官网 PDP 评论）", parentReviewEn: "One PDP reviewer specifically praised the included booklet for its tips and information on the baby's stage and ways to guide crawling practice. (Source: Lovevery PDP reviews)" },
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
      { name: "投球寻找盒", englishName: "Drop & Find Ball Box", category: "客体永久性", categoryEn: "Object permanence", howToUse: "把球从盒子顶部的洞口投进去，球会消失在盒子里；再拉开抽屉（或从侧面开口）把球找出来给宝宝看。先完整示范一遍，再让宝宝自己投球、自己想办法取球，两种球换着投，比较滚动和声音的不同。", howToUseEn: "Drop a ball through the hole in the top so it disappears inside the box, then pull open the drawer (or reach in from the side opening) to retrieve it. Demo the full sequence once, then let your baby drop the ball and figure out retrieval on their own; swap between the two balls to compare how they roll and sound.", developmentGoal: "投球消失再找回来，是客体永久性的经典练习；同时练手眼协调和初步的问题解决。", developmentGoalEn: "Making a ball disappear and finding it again is the classic object-permanence exercise; it also builds hand-eye coordination and early problem-solving.", parentReview: "Babylist 和 Target 评论里，投球盒是很多宝宝的最爱，有家长说女儿最喜欢的部分就是拉开抽屉；但 Target 一位家长提醒，抽屉和镜子对小手指有夹手风险，玩时要在旁边看着。（来源：Babylist / Target 评论）", parentReviewEn: "On Babylist and Target, the ball box is many babies' favorite — one parent says opening the drawer is her daughter's favorite part. A Target reviewer cautions that the drawer and mirror can pinch little fingers, so supervise play. (Sources: Babylist / Target reviews)" },
      { name: "发声雨声摇铃", englishName: "Making Sounds Rain Rattle", category: "声音因果", categoryEn: "Sound & cause-effect", howToUse: "把雨声棒竖起来慢慢翻转，让宝宝看着里面的小珠子落下、听雨声；再横着摇一摇、滚一滚。放在地板上滚动，鼓励宝宝爬过去追，声音会一路引导宝宝移动。", howToUseEn: "Tip the rain rattle slowly end over end so your baby can watch the beads fall and hear the rain sound; then shake it and roll it. Roll it across the floor to encourage crawling after it — the sound leads the way.", developmentGoal: "透明可视的声音来源帮宝宝理解声音从哪里来，建立动作与结果的因果联系，并用声音牵引大运动。", developmentGoalEn: "A visible sound source helps babies understand where sounds come from and links action to outcome; the rolling sound also motivates gross motor movement.", parentReview: "官网和 Target 评论里雨声棒常被点名为全套最爱：有家长说宝宝喜欢摇它、在地上滚它、再爬过去追着让声音继续；Target 评论也提到宝宝最爱雨声棒和投球盒的球。（来源：Lovevery 官网 / Target 评论）", parentReviewEn: "The rain rattle is repeatedly named a favorite in Lovevery and Target reviews: one parent describes her baby shaking it, rolling it across the floor, and crawling after it to keep the sound going; a Target reviewer says their son loved the rain rattle and the ball-drop balls most. (Sources: Lovevery / Target reviews)" },
      { name: "这是我镜子", englishName: "It's Me! Mirror", category: "自我认知", categoryEn: "Self-recognition", howToUse: "趴卧或坐着时把镜子立在宝宝正前方，指着镜子里的宝宝说名字、做鬼脸。也可以把镜子放在投球盒旁边当游戏的一部分，让宝宝在玩的过程中反复遇见镜子里的自己。", howToUseEn: "Prop the mirror in front of your baby during tummy time or sitting, point at the reflection, say their name, and make faces together. You can also set it beside the ball box so your baby keeps meeting their own reflection mid-play.", developmentGoal: "照镜子是自我意识萌芽的入口：宝宝从对镜中人好奇，到慢慢意识到那就是自己。", developmentGoalEn: "Mirrors are the doorway to self-awareness: babies move from curiosity about the baby in the mirror to gradually realizing it is themselves.", parentReview: "有家长在评论里说双面镜能让宝宝玩很久；但一位 Instagram 测评的妈妈说镜子不是她家宝宝的最爱，接受度因娃而异。（来源：Babylist 评论 / Instagram 测评）", parentReviewEn: "One reviewer says the double mirror occupies her baby for a long time; an Instagram reviewer, however, found the mirror was not her baby's favorite — mileage varies by baby. (Sources: Babylist reviews / Instagram review)" },
      { name: "木质球", englishName: "Wooden Ball", category: "感官对比", categoryEn: "Sensory comparison", howToUse: "把木球和套装里的另一只球轮流投进投球盒，让宝宝比较两只球的重量、质感、滚动速度和落进盒子的声音。也可以单独在地板上滚给宝宝追。", howToUseEn: "Alternate the wooden ball with the kit's other ball in the Drop & Find Ball Box and compare weight, texture, rolling speed, and the sound each makes landing inside. It also works on its own, rolled across the floor for your baby to chase.", developmentGoal: "同一游戏换不同材质的球，帮宝宝从对比中学习质感、声音和运动方式的差异。", developmentGoalEn: "Using balls of different materials in the same game teaches babies to notice differences in texture, sound, and movement through comparison." },
      { name: "《哎呀》纸板书", englishName: "'Uh-Oh' Board Book", category: "翻翻书共读", categoryEn: "Lift-the-flap reading", howToUse: "陪宝宝一页页翻，每页先让宝宝自己掀开小翻页，看日常小意外怎么被翻转成好结果；边读边把 Uh-oh 的语气夸张一点，宝宝会很快学会等翻页、抢着掀。", howToUseEn: "Read page by page and let your baby lift each flap themselves to see how an everyday 'uh-oh' gets turned around. Exaggerate the 'uh-oh!' tone as you read — babies quickly learn to anticipate the flap and reach to lift it.", developmentGoal: "翻页动作练手指精细动作，可预测的重复结构给宝宝安全感，也让宝宝接触最初的情绪转折：出问题不可怕，可以解决。", developmentGoalEn: "Lifting flaps builds finger dexterity, the predictable repeating structure provides comfort, and the story introduces an early emotional lesson: when something goes wrong, it can be fixed." },
      { name: "玩乐指南", englishName: "Play Guide", category: "家长指南", categoryEn: "Parent guide", howToUse: "先按宝宝当前月龄翻到对应章节，挑一个游戏照着做：把玩具放在宝宝够得着的位置，先示范一次，再留时间让宝宝自己探索。宝宝没兴趣时不用硬玩，隔几天换个场景再试。指南里还有每个阶段的发育里程碑和专家提示，适合喂奶、换尿布的碎片时间翻看。", howToUseEn: "Start with the chapter for your baby's current age and pick one activity to try: place the toy within reach, demo it once, then leave time for your baby to explore on their own. If they're not interested, don't force it — try again in a different setting in a few days. The guide also covers milestones for each stage and expert tips, and it's easy to dip into during feeds or diaper changes.", developmentGoal: "帮家长把玩具用对、用满：了解这个阶段宝宝在发展什么、为什么这样玩有效，减少买了不会用的浪费。", developmentGoalEn: "Helps parents use each toy well: what your baby is developing at this stage, why each activity works, and how to get full value out of the kit instead of letting it sit unused." },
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
      { name: "木质投放滚动坡道", englishName: "Wooden Drop & Roll Ramp", category: "追视与协调", categoryEn: "Tracking & coordination", howToUse: "把响铃球放在坡道顶端松手，看球一路滚下来、听声音由近及远；让宝宝自己放球、蹲下捡球再放。熟练后把接球的位置换到另一侧，鼓励宝宝预判球的落点移动身体去接。", howToUseEn: "Place a rattle ball at the top of the ramp and let go, watching it roll down and listening as the sound travels. Let your toddler place the ball, squat to retrieve it, and repeat. Once that's easy, move the catching spot to the other side so they anticipate the ball's path and move their body to meet it.", developmentGoal: "追踪滚动的球练视觉追视和手眼协调，放球—蹲下—捡球的循环同时练下肢力量和大运动协调。", developmentGoalEn: "Tracking a rolling ball builds visual tracking and hand-eye coordination, while the place–squat–retrieve loop strengthens legs and whole-body coordination.", parentReview: "官网评论里有家长说坡道是每天都在用的单品：全家都爱这套，球坡道天天玩。（来源：Lovevery 官网 PDP 评论）", parentReviewEn: "A PDP reviewer says the family uses the ball ramp daily — it's part of their everyday rotation. (Source: Lovevery PDP reviews)" },
      { name: "我的第一个钱包", englishName: "My First Wallet", category: "精细动作与假装游戏", categoryEn: "Fine motor & pretend play", howToUse: "把木头硬币和卡片装进钱包，让宝宝自己拉拉链、掏硬币、插卡片。可以玩买东西的假装游戏：宝宝当收银员，你递卡、付硬币。卡片上的宝宝头像还能拿来认表情、编对话。", howToUseEn: "Load the wooden coins and cards into the wallet and let your toddler work the zipper, pull out coins, and slot in cards. Play pretend shop: your toddler is the cashier while you hand over a card and pay with coins. The baby faces on the cards invite emotion-naming and made-up conversations too.", developmentGoal: "拉链和插卡是高强度的捏取（钳形抓握）练习，假装买卖则同时启动语言和社交想象。", developmentGoalEn: "The zipper and card slots give intensive pincer-grasp practice, while pretend shopping sparks language and social imagination.", parentReview: "钱包是这套里口碑最集中的一件：官网评论里有 15 个月宝宝对其他单品不感兴趣、只爱钱包的；也有家长说孙女最爱钱包里的卡片和木头硬币，宝宝脸卡片能让孩子看很久。（来源：Lovevery 官网 PDP 评论）", parentReviewEn: "The wallet draws the strongest PDP feedback in this kit: one parent of a 15-month-old says the wallet was the only piece that held interest, and another says her granddaughter loves the cards with babies' faces and the wooden coins. (Source: Lovevery PDP reviews)", note: "拉链钱包，含木质硬币和卡片", noteEn: "Zipper wallet with wooden coins and cards" },
      { name: "大孩子球", englishName: "Big Kid Ball", category: "大运动球类", categoryEn: "Gross motor ball play", howToUse: "在室内空地上和宝宝面对面坐下滚球、推球，宝宝会走后换成踢球和追球。软球不怕砸，鼓励宝宝双手抱球、举过头顶扔，练全身大动作。", howToUseEn: "Sit facing your toddler on open indoor floor space and roll and push the ball back and forth; once they're walking, move on to kicking and chasing it. The soft ball is indoor-safe, and hugging it, lifting it overhead, and throwing it all build whole-body movement.", developmentGoal: "大尺寸软球专为刚学步的孩子设计：练双手协调、全身力量和最初的轮流互动。", developmentGoalEn: "A large, soft ball sized for new walkers: builds two-handed coordination, whole-body strength, and early turn-taking.", parentReview: "官网评论里有家长说孙女特别喜欢这只球，大小正合适、比普通球更容易抓握，全家都爱拿它滚球传接。（来源：Lovevery 官网 PDP 评论）", parentReviewEn: "PDP reviewers praise the ball: one grandmother says her granddaughter loves it because the size is perfect and easier to grab than a regular ball, and another family rolls and plays catch with it together. (Source: Lovevery PDP reviews)" },
      { name: "《我的第一批词汇》纸板书", englishName: "'My First Words' Board Book", howToUse: "跟着书里小宝宝的一天慢慢翻页，指着画面里的日常物品和动作，读出对应的常用词，再指一指家里真实的那件东西，让宝宝把词和实物对上号。", howToUseEn: "Follow a toddler's day page by page, pointing to the everyday objects and actions pictured, saying the common first word for each, then pointing to the real thing at home so your baby connects word to object.", developmentGoal: "在熟悉的日常场景里积累第一批核心词汇，练习指认和发音意愿，为开口说话打基础。", developmentGoalEn: "Builds a first core vocabulary inside familiar daily routines, practicing pointing, recognition, and early attempts at words.", category: "语言启蒙", categoryEn: "First words", crossoverFrom: "The Thinker (book bundle)" },
      { name: "玩乐指南", englishName: "Play Guide", category: "家长指南", categoryEn: "Parent guide", howToUse: "先按宝宝当前月龄翻到对应章节，挑一个游戏照着做：把玩具放在宝宝够得着的位置，先示范一次，再留时间让宝宝自己探索。宝宝没兴趣时不用硬玩，隔几天换个场景再试。指南里还有每个阶段的发育里程碑和专家提示，适合喂奶、换尿布的碎片时间翻看。", howToUseEn: "Start with the chapter for your baby's current age and pick one activity to try: place the toy within reach, demo it once, then leave time for your baby to explore on their own. If they're not interested, don't force it — try again in a different setting in a few days. The guide also covers milestones for each stage and expert tips, and it's easy to dip into during feeds or diaper changes.", developmentGoal: "帮家长把玩具用对、用满：了解这个阶段宝宝在发展什么、为什么这样玩有效，减少买了不会用的浪费。", developmentGoalEn: "Helps parents use each toy well: what your baby is developing at this stage, why each activity works, and how to get full value out of the kit instead of letting it sit unused." },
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
      { name: "围裙", englishName: "Apron", category: "生活自理", categoryEn: "Practical life", howToUse: "做饭或做点心前，先帮宝宝穿上自己的围裙，系带时让宝宝扶着或自己试着拉。仪式感拉满后再开始备餐，围裙脏了直接清洗，慢慢变成宝宝一进厨房就想穿的信号。", howToUseEn: "Before cooking or making a snack, help your toddler put on their own apron — let them hold it steady or try the ties themselves. Start prepping only once the apron is on; it washes clean, and over time becomes the signal that kitchen time is starting.", developmentGoal: "穿围裙是独立做事的第一步仪式：让孩子觉得备餐是自己的正经工作，建立自理自信。", developmentGoalEn: "Putting on an apron is the first ritual of independent work: it makes food prep feel like the child's own real job and builds self-care confidence.", parentReview: "Target 评论里有家长说孩子最爱穿上围裙做'食谱'，围裙和食谱书是最受欢迎的两件；也有家长夸围裙和食谱书、钢碗尺寸都做得好。（来源：Target 评论）", parentReviewEn: "Target reviewers say their toddlers love putting on the apron to make the 'recipes,' with the apron and recipe book the most-loved pieces; another praises the apron, book, and the perfectly sized steel bowl. (Source: Target reviews)" },
      { name: "我的第一本食谱", englishName: "My First Recipes", category: "看图做食谱", categoryEn: "Visual recipes", howToUse: "和宝宝一起翻食谱书，挑一道图示食谱，让宝宝指着图片认食材和步骤，再照着一步步真做：洗、舀、倒、拌。50 道食谱从简单小点心开始，宝宝能独立完成的部分尽量放手。", howToUseEn: "Flip through the recipe book together, pick a pictured recipe, and let your toddler point to the ingredients and steps before making it for real: washing, scooping, pouring, mixing. The 50 recipes start with simple snacks; hand over every step your toddler can safely do alone.", developmentGoal: "看图读步骤是阅读理解的雏形：把图片顺序和真实动作对应起来，练排序、专注和跟随指令。", developmentGoalEn: "Reading pictured steps is proto-reading comprehension: matching picture sequences to real actions builds sequencing, focus, and following instructions.", parentReview: "食谱书是 Target 评论里公认的明星：有家长说挑食的 3 岁孩子因为这套真的愿意尝新食物了；批评也集中——有人希望有按食材或菜名索引的目录、步骤卡正反面翻看不方便，而且不少食谱需要用到的 Lovevery 切菜器并不在套装里。（来源：Target 评论）", parentReviewEn: "The recipe book is the Target-reviewed standout: one parent says her picky 3-year-old actually tried new foods because of this kit. Criticism is specific too — reviewers want a table of contents by ingredient or recipe name, find the double-sided step cards awkward, and note many recipes call for the Lovevery chopper, which isn't included. (Source: Target reviews)", note: "分步骤图示指南，含 50 个食谱（即本款的图示食谱书）", noteEn: "Step-by-step visual guide with 50 recipes — this is the kit's visual recipe book" },
      { name: "可叠分数杯", englishName: "Stackable Fraction Cups", howToUse: "这是一套可以嵌套的量杯，每个杯子代表一个分数，比如整体、一半、三分之一。家长可以和宝宝一起玩堆叠游戏，或者在玩沙、玩水的时候使用，通过实际操作感受分数的概念。", howToUseEn: "This is a set of nesting measuring cups, where each cup represents a fraction, such as a whole, a half, or a third. Parents can play stacking games with their baby or use them during sand and water play to help them grasp the concept of fractions through hands-on experience.", developmentGoal: "帮助宝宝建立对整体和部分的概念，初步理解分数的含义。同时，堆叠和嵌套的动作可以锻炼他们的手眼协调能力和空间感。", developmentGoalEn: "This helps your baby build an understanding of the concepts of whole and parts, and to begin to understand the meaning of fractions. At the same time, the actions of stacking and nesting can exercise their hand-eye coordination and spatial awareness.", parentReview: "很多家长喜欢这个玩具，觉得它把抽象的分数概念变得很直观。在洗澡或者玩沙的时候用，孩子很喜欢。但也有家长觉得，对于三岁的孩子来说，分数的概念还是太早了，孩子只是把它们当作普通的堆叠杯来玩。", parentReviewEn: "Many parents love this toy, finding that it makes the abstract concept of fractions very intuitive. It's a hit during bath time or sand play. However, some parents feel that the concept of fractions is too advanced for a three-year-old, and their child just plays with them as regular stacking cups.", category: "早期数学", categoryEn: "Early math", crossoverFrom: "The Analyst" },
      { name: "食谱备料杯", englishName: "Recipe Prep Cups", category: "备餐分拣", categoryEn: "Prep & sorting", howToUse: "照食谱备餐时，用小杯子分装每种食材，让宝宝负责把食材倒进对应的杯子、再逐杯倒入大碗。平时也可以拿来玩舀水、舀豆子的分拣游戏，练手部控制。", howToUseEn: "When following a recipe, use the small cups to portion each ingredient: your toddler pours ingredients into the matching cups, then tips them one by one into the big bowl. They also work for scooping-and-sorting play with water or beans to build hand control.", developmentGoal: "分装和倾倒练手眼协调与量感，为按步骤做事和早期数学的整体—部分概念打底。", developmentGoalEn: "Portioning and pouring build hand-eye coordination and a sense of quantity, grounding both step-following and early part–whole math concepts." },
      { name: "不锈钢碗", englishName: "Stainless Steel Bowl", category: "搅拌实操", categoryEn: "Mixing", howToUse: "把食材放进钢碗让宝宝搅拌，防滑底能减少打翻；尺寸按小手设计，宝宝可以双手端起倒进杯子或锅里。真做饭、玩水、装玩具都能用。", howToUseEn: "Put ingredients in the steel bowl for your toddler to mix — the non-slip bottom helps prevent spills. It's sized for little hands to lift with both hands and pour into a cup or pot, and works for real cooking, water play, or carrying toys.", developmentGoal: "端、倒、拌是厨房核心动作，这只碗让宝宝用真实工具完成真实任务，而不是假装游戏。", developmentGoalEn: "Lifting, pouring, and mixing are core kitchen actions; this bowl lets toddlers do real tasks with a real tool instead of pretend play.", parentReview: "Target 评论里有家长专门夸这只不锈钢碗尺寸正合适；也有家长整体提到套装里除钢碗外的量杯类是塑料的，介意材质的家长可以留意。（来源：Target 评论）", parentReviewEn: "A Target reviewer specifically calls the stainless steel bowl perfectly sized; another notes that, apart from the bowl, the measuring pieces are plastic — worth knowing if materials matter to you. (Source: Target reviews)" },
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
      { name: "量一量木质钉板拼图", englishName: "Size Up Wooden Peg Puzzle", category: "排序与逻辑", categoryEn: "Sequencing & logic", howToUse: "让宝宝把木钉按从大到小（或从小到大）的顺序插进对应的孔，排对后按下机关，木钉会一起掉下去，再重来一遍。先只给两三根钉练手，熟练后再给全套，并引导宝宝说出'这个大、这个小'。", howToUseEn: "Have your toddler fit the wooden pegs into their holes in size order — biggest to smallest or the reverse. When the sequence is right, press the lever and watch all the pegs drop, then start again. Begin with just two or three pegs, add the full set once they've got it, and narrate 'this one is big, this one is small' as they work.", developmentGoal: "按大小排序是早期数学和逻辑思维的直接练习，反复掉落重来的机制让孩子愿意自己重复几十遍。", developmentGoalEn: "Ordering by size is direct practice in early math and logical thinking, and the drop-and-repeat mechanism makes children want to redo it dozens of times on their own.", parentReview: "官网评论里多位家长说木钉拼图是孩子反复回头玩的单品：有家长本来担心和 Thinker 套装里的木钉投放太像，结果孩子很喜欢这个新挑战；也有家长说大宝教会了小宝怎么玩。（来源：Lovevery 官网 PDP 评论）", parentReviewEn: "Multiple PDP reviewers say the peg puzzle is the piece their child returns to again and again: one parent worried it was too similar to the peg drop in The Thinker kit, but her son loves the new challenge; another describes an older sibling teaching the younger one how to play. (Source: Lovevery PDP reviews)" },
      { name: "蒙特梭利农场动物配对", englishName: "On the Farm Animal Match Inspired By Montessori", category: "配对分类", categoryEn: "Matching & sorting", howToUse: "把农场动物摆出来，让宝宝把相同的动物配成对，或者把动物和对应的图片/栖息地配起来。玩完收进束口袋里，出门带着也能玩；进阶玩法是只摸袋子里的动物、靠手感猜是哪只。", howToUseEn: "Lay out the farm animals and let your toddler match identical animals into pairs, or match each animal to its picture or habitat. Everything stores in the drawstring bag for on-the-go play; a harder version is feeling inside the bag and guessing the animal by touch alone.", developmentGoal: "配对游戏练观察、比较相同与不同，是分类和早期逻辑的基础，也顺带扩展动物词汇。", developmentGoalEn: "Matching games build observation and comparing same versus different — the foundation of sorting and early logic — while expanding animal vocabulary.", parentReview: "官网评论里家长普遍欢迎这批新动物：有人说动物是家里已有 Play Kit 动物的好补充，孩子喜欢一边玩动物一边读农场绘本；也有家长说孩子一下子就自己摸索出了配对玩法，特别有成就感。（来源：Lovevery 官网 PDP 评论）", parentReviewEn: "PDP reviewers welcome the new animals: one says they complement the animals from the full Play Kits and her child plays with them while reading the farm book; another says her daughter figured out the matching game immediately and was visibly proud of herself. (Source: Lovevery PDP reviews)", note: "含束口袋；是 The Companion 中 Montessori Animal Match 的扩展版", noteEn: "Includes a drawstring bag; an expanded version of the Montessori Animal Match from The Companion", crossoverFrom: "The Companion (expanded version)" },
      { name: "《赖兰说不》纸板书", englishName: "'Rylan Says No!' Board Book", howToUse: "共读赖兰的故事：好玩的事情要结束时他不想停下来，大声说「不」。读的时候和孩子聊一聊赖兰的感受，再联系自家日常里「再玩五分钟」「该回家了」的场景，帮他把自己的情绪说出来。", howToUseEn: "Read Rylan's story together: when a fun activity has to end, he doesn't want to stop and says a big \"no!\" Talk about how Rylan feels, then connect it to your own \"five more minutes\" and time-to-go-home moments so your child can put words to the same feelings.", developmentGoal: "通过一个孩子不想让快乐结束的真实故事，帮孩子认识和处理大情绪，练习情绪表达与过渡场景的适应。", developmentGoalEn: "Through a relatable story about not wanting the fun to end, children learn to recognize and work through big emotions, practicing emotional expression and handling transitions.", category: "情绪共读", categoryEn: "Emotions reading", crossoverFrom: "The Companion (book bundle)" },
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
      { name: "跟我做流程板", englishName: "Follow Along Routine Board", category: "流程与自理", categoryEn: "Routines & independence", howToUse: "把一天的流程用图卡排在板子上：先从'先…然后…'两步开始，比如先刷牙、然后上床。带宝宝一起贴卡、按顺序指读，做完一步翻过一步；流程变长后逐步加到四五步，如厕训练、出门准备都能这样拆解。", howToUseEn: "Arrange the day's routine on the board with picture cards: start with two-step 'first… then…' sequences, like first brush teeth, then bed. Place the cards together, point and read them in order, and flip each one as it's done. Build up to four or five steps over time — toilet training and getting out the door both break down this way.", developmentGoal: "把抽象的时间顺序变成看得见的图，孩子能预判接下来发生什么，减少转换环节的对抗，练计划和自理。", developmentGoalEn: "Turning abstract time sequences into visible pictures lets children predict what comes next, easing transition battles while building planning and independence.", parentReview: "官网和 Target 评论都提到流程板对转换环节的帮助：有家长说正在如厕训练时'先…然后…'卡片是很好的视觉提醒；Target 评论说图卡磁贴排好顺序后孩子很快就能跟上、不再发脾气，板子还能随成长排更长的序列。（来源：Lovevery 官网 / Target 评论）", parentReviewEn: "Lovevery and Target reviewers credit the board with smoother transitions: one parent used the first/then cards as a visual reminder during toilet training, and a Target reviewer says once the picture magnets are set in order, her child picks it up quickly with no more tantrums — and the board grows to longer sequences. (Sources: Lovevery / Target reviews)", note: "Target/Shipt 文案作 Magnetic Follow Along Routine Board（磁性）", noteEn: "Target/Shipt copy calls it the Magnetic Follow Along Routine Board" },
      { name: "倒计时彩色计时器", englishName: "Countdown Color Timer", howToUse: "这款计时器可以帮助幼儿理解时间概念，并缓解转换活动时的困难。父母可以用它来为各种活动设置一个视觉倒计时，比如游戏时间、看屏幕时间或者准备出门。消失的颜色为时间的流逝提供了一个清晰而具体的可视化呈现。", howToUseEn: "This timer can help young children understand the concept of time and ease the difficulty of transitioning between activities. Parents can use it to set a visual countdown for various activities, such as playtime, screen time, or getting ready to go out. The disappearing color provides a clear and concrete visualization of the passage of time.", developmentGoal: "这款玩具有助于培养孩子对时间的理解、耐心和自我调节能力。它还可以减少孩子在活动转换期间的挫败感和焦虑感。", developmentGoalEn: "This toy helps cultivate a child's understanding of time, patience, and self-regulation skills. It can also reduce a child's frustration and anxiety during activity transitions.", parentReview: "家长们发现这款计时器对于管理幼儿的日常生活和活动转换非常有用。他们很欣赏这种视觉提示，认为它比口头提醒对年幼的孩子更有效。一些家长提到他们希望更早得到这款计时器。少数家长指出，产品需要自备电池。", parentReviewEn: "Parents have found this timer to be very useful for managing their young children's daily routines and activity transitions. They appreciate the visual cue, believing it to be more effective for young children than verbal reminders. Some parents mentioned they wished they had gotten this timer sooner. A few parents pointed out that the product requires batteries, which are not included.", category: "时间概念", categoryEn: "Concept of time", crossoverFrom: "The Researcher" },
      { name: "《出门啦》纸板书", englishName: "'Out the Door' Board Book", howToUse: "这是一本关于日常生活流程的绘本，讲述了小主角Mira早上起床、刷牙、玩耍、最后准备出门的故事。家长可以和孩子一起阅读，并联系孩子自己的生活经验，帮助他们建立时间观念和顺序感。", howToUseEn: "This is a picture book about daily routines, telling the story of the main character, Mira, waking up in the morning, brushing her teeth, playing, and finally getting ready to go out. Parents can read with their children and connect it to their own life experiences to help them establish a sense of time and sequence.", developmentGoal: "帮助孩子理解日常生活的顺序和流程，培养他们的自理能力和时间观念。书中关于“先玩玩具还是先穿鞋”的冲突，也能引发孩子对解决问题的思考。", developmentGoalEn: "Helps children understand the order and flow of daily life, and cultivates their self-care ability and sense of time. The conflict in the book about whether to play with toys first or put on shoes first can also trigger children's thinking about problem-solving.", parentReview: "很多家长觉得这本书非常贴近生活，孩子很有共鸣。书中的小冲突和解决方案，能帮助孩子更好地处理自己的情绪和需求。有评论说，这本书的画风很可爱，孩子很喜欢反复阅读。", parentReviewEn: "Many parents feel that this book is very close to life and that their children resonate with it. The small conflicts and solutions in the book can help children better manage their emotions and needs. One review said that the book's art style is very cute and that their child loves to read it over and over again.", category: "流程共读", categoryEn: "Routine reading", crossoverFrom: "The Storyteller" },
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
      { name: "随身栖息地配对", englishName: "On-the-Go Habitat Match", category: "栖息地配对", categoryEn: "Habitat matching", howToUse: "把配对垫铺开，让宝宝把动物贴片放到对应的栖息地图案上，一边放一边说动物名字和叫声。垫子带收纳口袋，玩完把贴片收回去，出门也能带。", howToUseEn: "Unroll the matching mat and let your toddler place each creature patch on its matching habitat, naming the animal and its sound as they go. The mat has a storage pocket — pack the patches back in and take it anywhere.", developmentGoal: "把动物和家配对，练观察分类和一一对应，同时积累自然词汇和对动物栖息地的最初概念。", developmentGoalEn: "Matching animals to their homes builds observation, sorting, and one-to-one correspondence, along with nature vocabulary and a first concept of habitats.", parentReview: "官网评论里有家长说女儿痴迷动物，这套正对胃口：最喜欢把动物配到软垫上的家里去。（来源：Lovevery 官网 PDP 评论）", parentReviewEn: "A PDP reviewer says her animal-obsessed daughter loves matching the animals to their homes on the soft play mat — this set was perfect for her. (Source: Lovevery PDP reviews)" },
      { name: "生物贴布", englishName: "Creature & Critter Patches", category: "动物认知", categoryEn: "Animal recognition", howToUse: "把软贴片散在垫子或地毯上，让宝宝按动物名字找出来、模仿叫声；也可以把贴片藏在房间各处玩寻宝。软材质适合小手抓握和假装游戏，给动物安排吃饭、睡觉的情节都行。", howToUseEn: "Scatter the soft patches on the mat or carpet and have your toddler find each animal by name and copy its sound; or hide the patches around the room for a treasure hunt. The soft pieces suit small hands and pretend play — feeding the animals, putting them to sleep, and more.", developmentGoal: "在抓、找、模仿中练动物识别和语言模仿，软贴片的触感也提供额外的感官输入。", developmentGoalEn: "Finding, holding, and imitating build animal recognition and language imitation, and the soft patches add tactile sensory input." },
      { name: "随身收纳包", englishName: "Carry-Along Kit", category: "收纳与外出", categoryEn: "Carrying & on-the-go", howToUse: "让宝宝把贴片、画笔或散步捡到的小宝贝分格装进手提盒，自己拎着出门。到公园、餐厅时打开就是一个现成的活动包，回家再自己收好。", howToUseEn: "Let your toddler sort patches, art supplies, or treasures found on walks into the compartments of the carry case and carry it themselves. At the park or a restaurant it opens into a ready-made activity kit, and they pack it away again at home.", developmentGoal: "自己收纳、自己携带练分类和责任感，也让孩子在外出场景里有可预测的专属活动。", developmentGoalEn: "Packing and carrying their own kit builds sorting skills and responsibility, and gives children a predictable activity of their own when out and about.", parentReview: "官网评论里家长很买这只手提盒的账：有人说孩子每次出门探险都要带上它装自然散步捡的宝贝；也有家长说盒子能装很多玩具、孩子能自己拎着走，收纳后摆出来也好看。（来源：Lovevery 官网 PDP 评论）", parentReviewEn: "PDP reviewers love the carry case: one family brings it on every adventure filled with treasures from nature walks, and another says it fits a ton of toys that her daughter can carry all by herself, and still looks good sitting out. (Source: Lovevery PDP reviews)" },
      { name: "《相反》纸板书", englishName: "'Opposites' Board Book", howToUse: "一页一页读成对出现的相反概念（大和小、开和关、快和慢），读到时用夸张的动作或表情演出来，再让孩子指一指哪边大、哪边小，鼓励他自己说出或复述画面内容。", howToUseEn: "Read the paired opposites page by page (big and small, open and shut, fast and slow), acting each one out with big gestures, then let your child point to which is big and which is small and start narrating the pictures themselves.", developmentGoal: "通过对比鲜明的画面理解相反概念，练观察比较能力，同时扩展描述性词汇。", developmentGoalEn: "High-contrast pairings make abstract opposites concrete, building comparison skills and descriptive vocabulary.", category: "概念启蒙", categoryEn: "Early concepts", crossoverFrom: "The Adventurer (book bundle)" },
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
      { name: "《我感受，我可以》", englishName: "'I Feel, I Can' Book", category: "情绪认知", categoryEn: "Emotion recognition", howToUse: "陪宝宝一页页看书里的真实照片脸，指出每种情绪的名字，再一起模仿那个表情。宝宝出现真实情绪时翻回对应的页面：'你现在是嫉妒，就像书里这样'，再往下看书里给的调节办法。", howToUseEn: "Read through the real-photo faces together, name each emotion, and copy the expressions. When a real feeling shows up, turn back to that page — 'you're feeling jealous, like in the book' — and then look at the strategy the book suggests for it.", developmentGoal: "先认得出、说得出情绪，才谈得上调节；真人照片比卡通脸更贴近宝宝在生活中看到的表情。", developmentGoalEn: "Regulation starts with recognizing and naming feelings; real photographs match the faces babies actually see in daily life better than cartoons do.", parentReview: "官网评论里有家长说这本书帮了大忙：用简单的解释讲清各种情绪，照片给亲子对话提供了话题，还帮女儿处理了妹妹出生后的嫉妒情绪。（来源：Lovevery 官网 PDP 评论）", parentReviewEn: "A PDP reviewer says the book has really helped: simple explanations of the emotions, photos that give parent and child things to talk about, and it helped her daughter work through jealousy after her baby sister was born. (Source: Lovevery PDP reviews)" },
      { name: "我感受我可以磁贴游戏", englishName: "I Feel, I Can Magnet Game", category: "情绪配对游戏", categoryEn: "Emotion matching game", howToUse: "把磁贴摆出来：一环是情绪名、一环是应对策略，让宝宝把情绪和策略配成组拼起来。平时当拼图玩，宝宝情绪上头时拿来指一指：现在是什么感觉、可以选哪个办法。", howToUseEn: "Lay out the magnets — one ring of emotion names and one ring of strategies — and let your child match and link each emotion with a strategy like a puzzle. Play it as a puzzle in calm moments, and bring it out when feelings run high to point at what's felt and which strategy to choose.", developmentGoal: "把'感受—办法'的配对变成可操作的游戏，让孩子在平静时先练熟，情绪来时才有现成的工具可用。", developmentGoalEn: "Turning the feeling-to-strategy pairing into a hands-on game lets children practice while calm, so the tool is ready when big feelings arrive.", parentReview: "官网评论里有家长说孩子一下子就被磁贴和书吸引住了，看着孩子开始说出情绪的名字、模仿表情特别惊喜。（来源：Lovevery 官网 PDP 评论）", parentReviewEn: "A PDP reviewer says her toddler was instantly drawn to the magnets and book, and it's been amazing watching him start to name emotions and copy faces. (Source: Lovevery PDP reviews)", note: "官方博客作 “I Feel, I Can” Magnet Game & Path", noteEn: "The official blog calls it the “I Feel, I Can” Magnet Game & Path" },
      { name: "平静圈", englishName: "Calming Circle", howToUse: "这是一个可以握在手里的小玩具，配合呼吸练习卡片使用。当宝宝感到焦虑或者沮丧时，爸爸妈妈可以引导他/她握住这个小圈，然后跟着卡片上的指示，进行深呼吸，帮助情绪平复下来。", howToUseEn: "A small toy designed to be held in little hands, perfect for use with the breathing exercise cards. When your child feels anxious or upset, guide them to hold this ring and follow the card instructions to practice deep breathing, helping their emotions settle.", developmentGoal: "这个玩具主要是为了帮助宝宝学会情绪调节和自我安抚。通过具体可感的物体和呼吸练习，宝宝可以学习到管理自己情绪的有效方法。", developmentGoalEn: "This toy is primarily designed to help your little one learn emotional regulation and self-soothing skills. By engaging with a tangible object and practicing breathing exercises, your baby can discover effective ways to manage their feelings.", parentReview: "很多家长觉得这个小工具在帮助孩子冷静下来方面非常有效，尤其是在孩子发脾气或者感到不安的时候。它的尺寸和材质也很适合小手抓握。但也有家长认为，它的作用因人而异，对于有些孩子可能效果不明显。", parentReviewEn: "Many parents find this little tool to be incredibly effective in helping their children calm down, especially during tantrums or when they're feeling anxious. Its size and material are also perfectly suited for little hands to grasp. However, some parents feel that its effectiveness can vary from child to child, and it might not work as well for everyone.", category: "平静练习", categoryEn: "Calming practice", crossoverFrom: "The Persister" },
      { name: "玩乐指南", englishName: "Play Guide", category: "家长指南", categoryEn: "Parent guide", howToUse: "先按宝宝当前月龄翻到对应章节，挑一个游戏照着做：把玩具放在宝宝够得着的位置，先示范一次，再留时间让宝宝自己探索。宝宝没兴趣时不用硬玩，隔几天换个场景再试。指南里还有每个阶段的发育里程碑和专家提示，适合喂奶、换尿布的碎片时间翻看。", howToUseEn: "Start with the chapter for your baby's current age and pick one activity to try: place the toy within reach, demo it once, then leave time for your baby to explore on their own. If they're not interested, don't force it — try again in a different setting in a few days. The guide also covers milestones for each stage and expert tips, and it's easy to dip into during feeds or diaper changes.", developmentGoal: "帮家长把玩具用对、用满：了解这个阶段宝宝在发展什么、为什么这样玩有效，减少买了不会用的浪费。", developmentGoalEn: "Helps parents use each toy well: what your baby is developing at this stage, why each activity works, and how to get full value out of the kit instead of letting it sit unused." },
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
