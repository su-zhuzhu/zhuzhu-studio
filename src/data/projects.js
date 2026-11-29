/* zhuzhu studio — 精选作品数据（12 项，双语）
 *
 * 字段说明：
 *   slug / order      唯一标识 / 排序（小的在前）
 *   date              首次发布月份 YYYY-MM —— 首页时间线的节点就读它
 *   name              项目名（一般不译）
 *   tagline / desc    一句话 / 两句话介绍，{zh, en}
 *   repo              主 GitHub 链接
 *   page              本站详情页路径（如 '/hearai'）：产品线等处会优先指向它，
 *                     没有这个字段的项目才直接跳 GitHub
 *   featured          是否算精选（首页时间线里加亮，作品页顺序不变）
 */
export default [
  {
    slug: 'buy-your-country', date: '2026-11', featured: true, page: '/byc',
    name: { zh: 'Buy Your Country', en: 'Buy Your Country' },
    tagline: { zh: '买下你的国家', en: 'The AI assistant that makes sound visible' },
    desc: {
      zh: '在全球城市地图上购买城市、插上自己国家的国旗，通过税收与加价赎买争夺领土，为自己的国家冲锋陷阵。',
      en: 'Real-time speech recognition and AI captions that let the Deaf community "see" conversations. A full family of apps: Flutter, React Native, a Chrome extension and a NestJS backend.'
    },
    repo: '#',
  },
  {
    slug: 'hearai', date: '2026-06', featured: true, page: '/hearai',
    name: { zh: 'HearAI', en: 'HearAI' },
    tagline: { zh: '为「聋子英语」量身定制', en: 'The AI assistant that makes sound visible' },
    desc: {
      zh: 'HVPT（高变异语音训练）理念，通过 AI 持续生成大量不同声线、语境的音频，让大脑真正学会识别声音，而不是记住某一个录音。每一次聆听，都是全新的声音。',
      en: 'Real-time speech recognition and AI captions that let the Deaf community "see" conversations. A full family of apps: Flutter, React Native, a Chrome extension and a NestJS backend.'
    },
    repo: 'https://github.com/muyu66/hear-ai-flutter',
  },
  {
    slug: 'live-stream-pet', date: '2026-10', featured: false,
    name: { zh: 'LivestreamPet', en: 'HearAI' },
    tagline: { zh: '能说会道的直播伴侣', en: 'The AI assistant that makes sound visible' },
    desc: {
      zh: '专门面向直播场景的虚拟陪伴宠物，本地语气驱动动画表演。首个角色为奇魔猪，未来可以扩展。',
      en: 'Real-time speech recognition and AI captions that let the Deaf community "see" conversations. A full family of apps: Flutter, React Native, a Chrome extension and a NestJS backend.'
    },
    repo: 'https://github.com/su-zhuzhu/livestream-pet-zhuzhu',
  },
  {
    slug: 'mxd-bar', date: '2026-08', featured: false,
    name: { zh: '冒险岛工具条', en: 'HearAI' },
    tagline: { zh: '冒险岛怀旧服工具Bar', en: 'The AI assistant that makes sound visible' },
    desc: {
      zh: '提供 BOSS计时、EXP效率计算、999打卡、商人刷新通知，体积只有4M。',
      en: 'Real-time speech recognition and AI captions that let the Deaf community "see" conversations. A full family of apps: Flutter, React Native, a Chrome extension and a NestJS backend.'
    },
    repo: 'https://github.com/su-zhuzhu/mxd-bar',
  },
  {
    slug: 'tiny-voter', date: '2026-06', featured: false,
    name: { zh: 'TinyVoter', en: 'HearAI' },
    tagline: { zh: '轻量化投票系统', en: 'The AI assistant that makes sound visible' },
    desc: {
      zh: '以社区真实需求为导向的轻量化投票系统，可内嵌于软件或游戏中，作为社区共建的决策工具。用户可提交需求，社区成员通过免费票或付费票表达支持，管理员负责审核需求并推动落地实施。',
      en: 'Real-time speech recognition and AI captions that let the Deaf community "see" conversations. A full family of apps: Flutter, React Native, a Chrome extension and a NestJS backend.'
    },
    repo: 'https://github.com/su-zhuzhu/tiny-voter',
  },
  {
    slug: 'company-adventure', date: '2026-06', featured: false,
    name: { zh: '公司大冒险', en: 'HearAI' },
    tagline: { zh: '光怪陆离的公司大冒险', en: 'The AI assistant that makes sound visible' },
    desc: {
      zh: '放置类MMORPG 光怪陆离的公司大冒险 ~！招聘自己的 Team 去出差吧！',
      en: 'Real-time speech recognition and AI captions that let the Deaf community "see" conversations. A full family of apps: Flutter, React Native, a Chrome extension and a NestJS backend.'
    },
    repo: 'https://github.com/su-zhuzhu/company_adventure',
  },
  {
    slug: 'git-to-dailyreport', date: '2024-04', featured: false,
    name: { zh: 'git-to-dailyreport', en: 'StockMarket' },
    tagline: { zh: '智能化工作日报', en: 'The AI assistant that makes sound visible' },
    desc: {
      zh: '将Git日志通过大模型自动转换成每日工作报告。',
      en: 'Real-time speech recognition and AI captions that let the Deaf community "see" conversations. A full family of apps: Flutter, React Native, a Chrome extension and a NestJS backend.'
    },
    repo: 'https://github.com/su-zhuzhu/git-to-dailyreport',
  }
];
