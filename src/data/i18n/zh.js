/* zhuzhu studio — 中文文案（简体中文）
 * 英文文案在 ./en.js，两边键结构必须一致（缺键会在运行时告警并回退中文）。
 * 键顺序与 en.js 一一对应，方便对照查漏翻。
 */
export default {
  meta: {
    index: {
      title: 'zhuzhu studio 珠珠工作室 — AI · 游戏 · 小工具',
      desc: '合肥独立工作室 zhuzhu studio 官网：AI 工具、独立游戏与开源小玩具，70+ 仓库。吉祥物是一只比 ✌️ 的白猫。'
    },
    works: {
      title: '作品 · zhuzhu studio',
      desc: 'zhuzhu studio 开源作品精选：HearAI、直播宠物 ZhuZhu、MicYou、公司大冒险等 12 个项目。'
    },
    about: {
      title: '关于 · zhuzhu studio',
      desc: '一个人 + 一群 AI 搭档 + 一只比 ✌️ 的白猫，在合肥做了 70 多个开源仓库。'
    },
    hearai: {
      title: 'HearAI · 听力训练 · zhuzhu studio',
      desc: 'HearAI 用生成式 AI 大模型无限生成听力材料：同一句话多种音色，按复习情况强化记忆。支持 Android、iOS 与 Chrome 扩展。'
    },
    byc: {
      title: 'Buy Your Country · zhuzhu studio',
      desc: '在手机上的世界地图里买城市、定税率、收税款，连片的领地合成一面旗。税率 0–30%，新买的城市 10 分钟内抢不走。'
    },
    404: {
      title: '404 · 喵？ · zhuzhu studio',
      desc: '这只猫走丢了。'
    }
  },
  nav: {
    contact: '联系我们', products: '产品线',
    skip: '跳到主要内容', lang: '切换站点', menu: '菜单'
  },
  /* 旗舰位橱窗：内容全是 projects.js 的项目名 + tagline，这里只留一个小标题 */
  showcase: {
    window: '广告'
  },
  hero: {
    title: 'HearAI · 听',
    sub: 'HVPT（高变异语音训练）理念，通过 AI 持续生成大量不同声线、语境的音频，让大脑真正学会识别声音，而不是记住某一个录音。每一次聆听，都是全新的声音。',
    ctaWebsite: '前往官网',
    ctaDownload: '立即下载',
    catAlt: 'zhuzhu studio 的吉祥物：一只比着 ✌️ 的猫咪',
    phoneAlt: '概念图：一台竖着放、略微向右倾的手机，屏幕里是 HearAI 的实时字幕界面',
    screen: {
      live: '实时字幕',
      speakerA: '小林',
      speakerB: '客户',
      lineA: '这个真的能实时对上吗？',
      lineB: '能，延迟大概 0.4 秒。',
      partial: '正在识别',
      route: '中 → 英',
      latency: '延迟 0.4s'
    }
  },
  hearai: {
    eyebrow: 'HearAI · 听力训练',
    title: 'HearAI',
    lead: '通过生成式 AI 大模型提供无限资料练习听力，随时随地提高你的英语水平。',
    ctaGet: '立即体验',
    ctaGithub: '查看源码 ↗',
    featTitle: '核心功能',
    f1Title: '无限听力资源',
    f1Desc: '不定时推送由 AI 大模型生成的句子，练习材料不会用完。',
    f2Title: '多个语音大模型',
    f2Desc: '每个句子都提供多种不同音色的发音，不再只能听懂一种声音。',
    f3Title: '渐进式学习法',
    f3Desc: '听觉优先，逐步唤醒沉睡的记忆，而不是从拼写和语法开始。',
    f4Title: '记忆模型强化',
    f4Desc: '根据你的复习情况调整后面练什么，把遗忘压到最低。',
    getTitle: '下载 HearAI',
    getSub: '支持 Android 和 iOS，另有蓝奏云网盘与安装包。',
    freeLabel: '免费',
    getLanzou: '蓝奏云网盘下载',
    getBaidu: '百度网盘下载',
    getAndroid: 'Android 下载',
    endTitle: '耳朵是练出来的，不是背出来的',
    endSub: '每一轮都是新句子、新音色 —— 你练的其实是「听」这件事本身。'
  },
  /* Buy Your Country 产品页（pages/Byc.jsx）—— 只讲玩法 */
  byc: {
    title: 'Buy Your Country',
    lead: '一张世界地图，挑个便宜的小城开始插旗、收税、攒钱、扩张，将你的国旗铺满全世界 —— 别人也在盯着你名下那块地！',
    ctaPlay: '在线游玩',
    ctaNote: '手机浏览器直接进',
    loopTitle: '一玩就上手',
    loopSub: '填旗 → 收税 → 再买，或者被别人夺走 → 国旗连成片',
    s1Title: '真实城市',
    s1Desc: '从国家级到省级、再到城市级。可以随意购买真实世界的城市。城市价值依据人口、面积、经济综合考量。',
    s2Title: '按报价买下',
    s2Desc: '出价必须刚好等于报价，钱从余额里扣。余额、可同时拥有的城市数量都有上限，先小后大。',
    s3Title: '自由税率',
    s3Desc: '税率可以在一定范围内调节，每小时收割一波；用这笔钱再去买下别人的地盘！',
    s4Title: '抢 与 守',
    s4Desc: '买下的城稍不留意就会被别人出高价抢走；当然，看别人的国旗不顺眼也可以照样抢。',
    statsTitle: '实时统计',
    statCitiesLabel: '城市总数',
    statPlayersLabel: '在线玩家',
    statDealLabel: '单笔最高交易额',
    boardFlagTitle: '领先的国旗',
    boardPlayerTitle: '领先的玩家',
    boardHotTitle: '最热门城市',
    hotNote: '热度越高，报价越贵。',
    boardValueTitle: '最有价值的城市',
    statsNote: '数据来源于游戏公开统计，每分钟刷新。',
    ruleTitle: '游戏规则',
    r1Label: '税率上限（%）',
    r1Note: '再贪也调不过这个数。',
    r2Label: '改税间隔（小时）',
    r2Note: '调过一次就得等这么久。',
    r3Label: '新买保护（分钟）',
    r3Note: '这段时间内抢不走。',
    r4Label: '每日补贴次数',
    r4Note: '完成广告任务可换奖励。',
    ruleNote: '注意：以后可能适用赛季制规则。',
    endTitle: '第一座城，你打算从哪儿买起？',
    endSub: '小地方便宜、抢的人少；大城市贵得离谱，但一天的税就够买十座小城。越热门的城市价格会动态涨价。'
  },
  timeline: {
    title: '不止如此',
    sub: '软件、游戏、AI、数据，我们一直在努力前进。',
    star: '精选'
  },
  works: {
    title: '作品仓库',
    sub: '每一个都真的能用。点击卡片去 GitHub 看源码。',
    f: { all: '全部', ai: 'AI', game: '游戏', tool: '小工具' },
    empty: '这个分类暂时没有作品',
    active: '维护中',
    archived: '已归档',
    moreRepos: '更多仓库'
  },
  about: {
    title: 'ZHUZHU Studio',
    sub: '小步快跑 需求驱动 拥抱开源',
    storyTitle: '我们是谁？',
    story1: 'ZHUZHU Studio 是一个独立工作室。从 2017 年第一个用 PHP 写的星际远征网页小游戏开始，我们陆续创造或开源了 70 多个仓库：软件、工具、独立游戏、趁手的小东西。',
    story2: '我们不追求大而全。一个实时字幕、一个桌面宠物、一行命令生成的工作日报——够小、够具体、够好玩，就动手。',
    story3: '',
    mascotTitle: '认识 ZHUZHU',
    mascot1: 'ZHUZHU 是工作室的象征。它负责比 ✌️、卖萌，以及提醒你：做东西应该是一件开心的事。',
    mascot2: '原型长这样（点击试试）：',
    pTitle: '三件坚持的小事',
    p1: '小步快跑 — 先做能跑起来的 v0.1，验证方向后再快速迭代。',
    p2: '需求驱动 — 热衷于把创意变成产品，技术就是用来解决问题。',
    p3: '拥抱开源 — 由社区构建，为社区服务。',
  },
  contact: {
    emailCta: '发邮件'
  },
  social: {
    github: 'GitHub', x: 'X', discord: 'Discord',
    bilibili: 'B 站'
  },
  footer: {
    vision: '小步快跑 需求驱动 拥抱开源',
    copyright: '著作专利',
    privacy: '数据隐私',
    bug: '报告BUG',
    rights: '© 2026 ZHUZHU Studio',
  },
  misc: {
    meow: '喵~',
    nfTitle: '404 · 喵？',
    nfSub: '这只猫走丢了。要回首页吗？',
    backHome: '回首页'
  }
};
