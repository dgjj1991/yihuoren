/**
 * 一伙人社区 · 页面内容数据文件
 * ------------------------------------------------------------
 * 以后想往网站里增量添加课程、周末约玩、旁听日志、交流帖或心愿，
 * 只需要在下面对应的数组里按相同格式追加一条，不需要改动网页主结构。
 */

const DOMAIN_NAMES = {
  reading: '阅读与思辨',
  math_sci: '数学与科学探索',
  sports: '体育与身体素养',
  nature: '自然与户外'
};

const courses = [
  {
    id: 'tongxing-reading',
    avatarText: '童',
    sourceType: 'real',
    city: '成都',
    formatType: '成都线下',
    domain: 'reading',
    org: '童行书院（成都）',
    title: '小学思辨阅读课',
    grades: ['G3-G4', 'G5-G6'],
    gradeLabel: '小学中段（旁听四年级）',
    schedule: '周日下午 · 90分钟 · 成都线下',
    classSize: '小班讨论教学',
    priceNote: '成都线下常规学期课',
    learningMode: 4.0,
    participation: 4.5,
    lifeExt: 5.0,
    socialInt: 4.2,
    oneLiner: '从《兔子坡》故事聊到“吃糖粘牙是事实”、AI 证黎曼猜想与电车手机，训练区分事实、观点与推测。',
    suitableFor: '喜欢表达和思考、坐不住死板讲授课堂的孩子；看重思维方法与日常判断力的家长。',
    notSuitableFor: '目前更喜欢明确知识讲授和标准化练习，不太愿意参与开放式走动讨论的孩子。',
    visitDate: '2026-12-14 旁听',
    highlights: [
      '老师带孩子画阿纳达斯叔公态度时间线，不断追问“这是事实还是猜测”，不急着给标准答案。',
      '课堂吃糖插曲：老师引导“好吃是你的观点，糖有点粘牙是事实”，随后顺势让孩子把糖收进书包。',
      '讨论迁移到新能源汽车与 AI 证明黎曼猜想，孩子反驳“你又不是从未来穿越回来的！”收获 200 分。'
    ],
    fullNoteSummary: '90 多分钟的课堂氛围十分活跃，孩子可以适度走动、下课前还会用积分跟老师讨价还价。可贵的是它把阅读方法直接带入真实生活判断。',
    parentReviews: [
      { author: '成都四年级妈妈', text: '孩子回家开始跟我们区分哪句是事实、哪句是猜测了，完全不抵触上课。' }
    ],
    studentVoices: [
      { nick: '四年级同学', mood: '🤩 超级好玩', quote: '讨论黎曼猜想我说可以去问黎曼本人，老师笑我说犯了盗墓罪，哈哈！' }
    ],
    nextDirections: '喜欢思辨阅读的孩子，也可以搭配动手类数理探索课，或高年级衔接思辨说理与戏剧表达。'
  },
  {
    id: 'domath-art-math',
    avatarText: '数',
    sourceType: 'real',
    city: '成都',
    formatType: '营会',
    alsoFormats: ['成都线下'],
    domain: 'math_sci',
    org: 'Domath',
    title: '动手做数学 · 森林数学营与制作课',
    grades: ['G1-G2', 'G3-G4', 'G5-G6'],
    gradeLabel: '小学全段（混龄协作）',
    schedule: '寒暑假深度营会 + 成都学期内阅读/游戏/制作课',
    classSize: '混龄项目制小组',
    priceNote: '含学期常规课与寒暑假主题营期',
    learningMode: 4.8,
    participation: 4.5,
    lifeExt: 5.0,
    socialInt: 4.6,
    oneLiner: '锯木条修正切面做柏拉图立体、去木材市场算材料尺寸与预算，让数学变成做一件艺术品。',
    suitableFor: '对传统背公式有畏难感、喜欢动手制作、需要在生活工程和自然场景里理解数学的孩子。',
    notSuitableFor: '希望短时间内完成明确计算技巧训练、而非投入时间进行动手试错与返工的家庭。',
    visitDate: '2026-12-16 体验',
    highlights: [
      '锯柏拉图立体切面多次返工修正，切身感受到数学模型和计算正是为了减少盲目试错。',
      '过山车营去木材市场询价算尺寸、偏远营地提前规划耗材，数学直接支撑生活决策。',
      '混龄协作：大姐姐带小弟弟干活纠正，比老师反复叮嘱还管用。'
    ],
    fullNoteSummary: '动手做提供了在“无计可施时继续下去”的入口。把学习融入雪山日落、围炉早餐和木屋制作，让数学不再和生活割裂。',
    parentReviews: [
      { author: '成都三年级爸爸', text: '营期回来自己拿尺子量家里书柜算木板尺寸，对数学的恐惧消除了很多。' }
    ],
    studentVoices: [
      { nick: '三年级同学', mood: '🤯 烧脑但超爽', quote: '锯切面角度不对返工了好几次，算准挂到森林树上超级酷！' }
    ],
    nextDirections: '喜欢动手建构的孩子，后续也可延展至工程搭建、木工或科学实验项目。'
  },
  {
    id: 'planc-critical-reading',
    avatarText: 'C',
    sourceType: 'curated',
    city: '线上',
    formatType: '线上',
    domain: 'reading',
    org: 'C计划（Plan C）',
    title: '儿童思辨阅读课',
    grades: ['G1-G2', 'G3-G4', 'G5-G6'],
    gradeLabel: '小学 1-6 年级（按能力分级）',
    schedule: '线上小班直播互动 + 社群引导',
    classSize: '线上小班（全国可报）',
    priceNote: '按学期报名，开课前可做思辨能力诊断',
    learningMode: 3.2,
    participation: 3.8,
    lifeExt: 4.4,
    socialInt: 3.6,
    oneLiner: '系统化训练批判性思维与逻辑表达（著有《学会思考》），线上小班打破地域限制，与全国同龄伙伴观点碰撞。',
    suitableFor: '偏爱线上省去周末接送、希望孩子系统接触批判性思维方法论与逻辑工具的家庭。',
    notSuitableFor: '不喜欢屏幕互动，或特别依赖线下实体教室肢体互动与面对面场域的孩子。',
    visitDate: '公开课程档案',
    highlights: [
      '采用线上直播小班与社群引导，在成都本地也能直接参与全国跨城市同龄人的观点碰撞。',
      '侧重系统化的逻辑拆解与思维工具训练，可与线下沉浸式讨论课形成不同侧重的选择。'
    ],
    fullNoteSummary: 'C计划成立于 2016 年，核心特色是系统化的批判性思维框架，适合跨城市参与或想省去周末通勤接送的家庭。',
    parentReviews: [
      { author: '四年级妈妈', text: '老师拆解论据的思维工具很清楚，不用周末接送跑太远。' }
    ],
    studentVoices: [],
    nextDirections: '小学高段后可衔接青少年思辨说理课，训练复杂议题的论证与沟通。'
  },
  {
    id: 'planc-argumentation',
    avatarText: 'C',
    sourceType: 'curated',
    city: '线上',
    formatType: '线上',
    domain: 'reading',
    org: 'C计划（Plan C）',
    title: '青少年思辨说理课',
    grades: ['G5-G6', 'JUNIOR'],
    gradeLabel: '小学高段 5-6 年级 / 初中',
    schedule: '线上专题研讨 + 论证表达训练',
    classSize: '线上小班研讨',
    priceNote: '按专题或学期报名',
    learningMode: 3.5,
    participation: 4.0,
    lifeExt: 4.7,
    socialInt: 4.0,
    oneLiner: '围绕经典与现实议题训练论证拆解、理性说理与写作沟通，帮助高段和初中生摆脱非黑即白的简单判断。',
    suitableFor: '已有一定阅读与思考基础，希望提升深度论证、书面说理与理性沟通能力的少年。',
    notSuitableFor: '低年级或尚未建立基本阅读耐心的孩子。',
    visitDate: '公开课程档案',
    highlights: [
      '议题覆盖理性沟通、公共讨论与决策思维，适合小学高段向初中过渡阶段。'
    ],
    fullNoteSummary: '重点从故事阅读辨析延伸到复杂现实议题的口头与书面说理。',
    parentReviews: [],
    studentVoices: [],
    nextDirections: '可延展参与辩论社群、城市观察或社会实践调研项目。'
  },
  {
    id: 'sample-frisbee-club',
    avatarText: '盘',
    sourceType: 'community',
    city: '成都',
    formatType: '成都线下',
    domain: 'sports',
    org: '飞盘青年社（成都）',
    title: '儿童飞盘基础与团队运动游戏',
    grades: ['G1-G2', 'G3-G4', 'G5-G6'],
    gradeLabel: '小学 1-6 年级',
    schedule: '周末上午 · 成都公园草地 90分钟',
    classSize: '12-16人团队混编',
    priceNote: '单次体验约 140 元',
    learningMode: 4.2,
    participation: 4.6,
    lifeExt: 4.8,
    socialInt: 5.0,
    oneLiner: '强调无裁判的飞盘精神，在传接与跑位中锻炼身体协调、团队配合、沟通协商与规则意识。',
    suitableFor: '室内课较多、需要户外尽情奔跑、希望在团队运动中学会沟通与抗挫的孩子。',
    notSuitableFor: '对户外奔跑或团队球类运动暂时比较抗拒的孩子。',
    visitDate: '社区收录',
    highlights: [
      '极限飞盘没有场边裁判，需要孩子自己沟通判罚与复盘，非常锻炼协作与情绪管理。'
    ],
    fullNoteSummary: '兼顾体能消耗与团队协作的户外团队运动，很适合周末释放精力并结识运动搭子。',
    parentReviews: [],
    studentVoices: [],
    nextDirections: '熟悉基础传接后，可直接加入社区的周末飞盘约玩局。'
  },
  {
    id: 'sample-nature-walk',
    avatarText: '林',
    sourceType: 'community',
    city: '成都',
    formatType: '成都线下',
    domain: 'nature',
    org: '林间自然观察工坊（成都）',
    title: '公园生态观察与自然笔记漫步',
    grades: ['G1-G2', 'G3-G4'],
    gradeLabel: '小学 1-4 年级',
    schedule: '隔周六上午 · 成都湿地/植物园',
    classSize: '8组小队',
    priceNote: '单次约 180 元',
    learningMode: 4.5,
    participation: 4.3,
    lifeExt: 5.0,
    socialInt: 4.0,
    oneLiner: '带着放大镜和自然笔记本走进身边的公园湿地，通过观察鸟类与植物细节，培养耐心与好奇心。',
    suitableFor: '对昆虫植物好奇、喜欢慢下来观察细节、期待周末走出家门的亲子家庭。',
    notSuitableFor: '追求高强度体能对抗或竞技刺激的家庭。',
    visitDate: '社区收录',
    highlights: [
      '把观察和记录变成可延续的日常习惯，散步时也能随时抬头认鸟、低头辨叶。'
    ],
    fullNoteSummary: '温和细致的户外自然启蒙，引导孩子用图文记录真实的自然发现。',
    parentReviews: [],
    studentVoices: [],
    nextDirections: '适合延展到周末家庭轻徒步、露营或自然主题阅读。'
  }
];

const playActivities = [
  { id: 'p1', type: '运动', city: '成都', area: '锦江区白鹭湾', time: '本周六 10:00-11:30', age: '7-10岁', title: '周末草地飞盘约玩：找 4 个喜欢跑跳的小伙伴', host: '锦江飞盘爸爸', joined: 5, cap: 10, note: '家长需到场陪同，零基础可玩，自带水壶' },
  { id: 'p2', type: '桌游', city: '成都', area: '高新区大源社区', time: '本周五 19:00-20:30', age: '8-12岁', title: '小学生策略桌游夜：《璀璨宝石》《卡坦岛》找玩伴', host: '小满妈妈', joined: 4, cap: 6, note: '家长在旁喝茶聊天，孩子自己组局算账协商' },
  { id: 'p3', type: '户外', city: '成都', area: '青城前山/龙泉山', time: '下周日 全天', age: '6-11岁亲子', title: '轻徒步与自然寻宝小分队（3~4个家庭同行）', host: '林间家庭', joined: 3, cap: 4, note: '4km 缓坡路线，孩子互相作伴走完不喊累' },
  { id: 'p4', type: '阅读', city: '线上', area: '跨城线上', time: '隔周三晚 19:30', age: '9-11岁', title: '《兔子坡》读后线上小圆桌：听听不同城市孩子怎么想', host: '成都四年级家长', joined: 7, cap: 10, note: '线上共读交流，由两位家长轮流主持引导' },
  { id: 'p5', type: '家庭活动', city: '成都', area: '武侯区社区花园', time: '元旦假期下午', age: '全龄亲子', title: '冬日“一人一菜”家庭聚会 + 二手绘本交换', host: '一伙人成都社区', joined: 8, cap: 15, note: '每家带一道拿手小菜和 3 本闲置好书' }
];

const serviceLogs = [
  { courseId: 'domath-art-math', user: '一伙人观察员', action: '第 1 次深访', place: 'Domath（松潘森林数学营）', time: '2026-12-16 全天 · 阿坝松潘', tag: '数学与科学探索', summary: '记录孩子锯木条做柏拉图立体、反复修正切面、混龄大姐姐带小弟弟协作，以及去木材市场算尺寸比价的真实过程。' },
  { courseId: 'tongxing-reading', user: '一伙人观察员', action: '第 1 次旁听', place: '童行书院（小学四年级思辨阅读）', time: '2026-12-14 周日下午 · 90分钟 · 成都', tag: '阅读与思辨', summary: '共读《兔子坡》，用“吃糖粘牙是事实”区分事实与观点，并延伸到 AI 证黎曼猜想与电车讨论，气氛活跃可自由走动。' }
];

const exchangePosts = [
  { title: '孩子上课坐不住、爱走来走去，是不是就不能上阅读思辨课？', author: '成都高新家长', city: '成都', time: '昨天', replies: 9, snippet: '旁听完童行书院后有感：只要老师能收得回来，90分钟允许适当走动和讨论反而能保护表达欲……' },
  { title: '第一次带几个不相识的家庭一起去徒步，怎么让孩子们快速玩到一块？', author: '户外热心爸爸', city: '成都', time: '3天前', replies: 14, snippet: '经验是别让大人一直催着走，发一张自然观察任务卡给混龄孩子，大娃会自动带小娃……' },
  { title: '其他城市的家长也想在本地组织周末桌游与探访，怎么一起玩？', author: '杭州妈妈', city: '其他城市', time: '5天前', replies: 6, snippet: '很认同先连接真实的人，希望能把成都这边整理好的旁听经验也分享给我们……' }
];

const wishes = [
  { id: 'w1', badge: '成都 · 科技创造', title: '想了解高新天府三街周边的创意编程课，孩子自己创作的空间大吗？', votes: 18 },
  { id: 'w2', badge: '成都 · 戏剧表达', title: '青羊/锦江有没有偏即兴戏剧、不急着排商业演出的小班？', votes: 24 },
  { id: 'w3', badge: '线上 · 思辨对比', title: '想听听 C计划 线上思辨课和成都线下课的真实上课体验对比', votes: 31 },
  { id: 'w4', badge: '成都 · 户外木工', title: '成都周边周末半日木工或自然建造工作坊求探访', votes: 15 }
];

const communityFeeds = [
  { city: '成都', user: '三年级同学家长代发', text: '在 @Domath 动手做数学：“锯切面返工了好几次，算准之后挂到森林上超级酷！” [🤯 烧脑但超爽]', time: '2小时前' },
  { city: '成都', user: '四年级同学家长代发', text: '在 @童行书院 思辨阅读：“我说黎曼猜想可以去问黎曼本人，大家都笑了！” [🤩 超级好玩]', time: '1天前' },
  { city: '重庆', user: '重庆热心妈妈', text: '看了成都的《兔子坡》旁听实录，打算周末也在本地约 3 个家庭试一次亲子读书会！', time: '2天前' }
];

const happeningItems = [
  {
    "id": "hap-1",
    "title": "山育未来｜山育未来云课堂 2026 秋季学期线上支教志愿者持续招募",
    "linkLabel": "查看招募推文",
    "url": "https://mp.weixin.qq.com/s/Qe8FpwU82mWBcezmsfyUfQ",
    "updatedAt": "2026-12-24",
    "recruitWindow": "即日起至12月15日（滚动招募）",
    "deadline": "ongoing",
    "status": "active",
    "tags": [
      "线上支教",
      "志愿招募",
      "滚动招募"
    ],
    "relatedOrg": "山育未来",
    "details": [
      {
        "text": "加入我们，一起参与到真实的乡村支教课堂（双师/线上素养课堂，面向乡村中小学持续招募线上支教志愿者）。",
        "segments": [
          {
            "type": "text",
            "text": "加入我们，一起参与到真实的乡村支教课堂（双师/线上素养课堂，面向乡村中小学持续招募线上支教志愿者）。"
          }
        ]
      }
    ]
  },
  {
    "id": "hap-2",
    "title": "PEER 毅恒挚友｜成为中学生的成长伙伴 | 2027春季挚行者&友毅思导师等你加入",
    "linkLabel": "查看招募推文",
    "url": "https://mp.weixin.qq.com/s/TZah3JSr7vbvyZ1fcCMyag",
    "updatedAt": "2026-12-23",
    "recruitWindow": "即日起–1月下旬",
    "deadline": "2027-01-31",
    "status": "active",
    "tags": [
      "志愿招募",
      "支教/驻校",
      "朋辈导师"
    ],
    "relatedOrg": "PEER 毅恒挚友",
    "details": [
      {
        "text": "**挚行者**：服务一学年（2027年3月～2028年1月，正常寒暑假）；服务一学期（2027年春季学期3～7月）；优先录取驻地服务一学年的伙伴。",
        "segments": [
          {
            "type": "bold",
            "text": "挚行者"
          },
          {
            "type": "text",
            "text": "：服务一学年（2027年3月～2028年1月，正常寒暑假）；服务一学期（2027年春季学期3～7月）；优先录取驻地服务一学年的伙伴。"
          }
        ]
      },
      {
        "text": "**友毅思导师**：2027年春季学期4～6月（项目滚动招募，秋季学期招募期为27年6～7月）。",
        "segments": [
          {
            "type": "bold",
            "text": "友毅思导师"
          },
          {
            "type": "text",
            "text": "：2027年春季学期4～6月（项目滚动招募，秋季学期招募期为27年6～7月）。"
          }
        ]
      }
    ]
  }
];
