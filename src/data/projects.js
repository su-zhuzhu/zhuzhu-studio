/* zhuzhu studio — 精选作品数据（三语：zh / zhHant / en）
 *
 * 字段说明：
 *   slug              唯一标识（nav.js 靠它引用，大小写不敏感）
 *   date              首次发布月份 YYYY-MM —— 首页时间线的节点读它，并按它旧→新排序
 *   name              项目名（一般不译）
 *   tagline / desc    一句话 / 两句话介绍，{zh, zhHant, en}
 *                     取用走 lib/i18n 的 pick()；漏写 zhHant 会回退 zh（简体），不会露键名
 *   repo              主仓库链接（'#' 表示还没公开地址）
 *   page              本站详情页路径（如 '/hearai'）：产品线等处优先指向它，
 *                     没有这个字段的项目才直接开仓库
 *   featured          是否算精选（首页时间线里加亮）
 */
export default [
  {
    slug: 'buy-your-country', date: '2026-11', featured: true, page: '/byc',
    name: { zh: 'Buy Your Country', zhHant: 'Buy Your Country', en: 'Buy Your Country' },
    tagline: { zh: '买下你的国家', zhHant: '買下你的國家', en: 'Buy Your Country' },
    desc: {
      zh: '在全球城市地图上购买城市、插上自己国家的国旗，通过税收与加价赎买争夺领土，为自己的国家冲锋陷阵。',
      zhHant: '在全球城市地圖上購買城市、插上自己國家的國旗，透過稅收與加價贖買爭奪領土，為自己的國家衝鋒陷陣。',
      en: 'On a world city map, purchase cities and plant your national flag, vie for territory through taxation and outbidding/redemption, and fight for your country.'
    },
    repo: '#',
  },
  {
    slug: 'hearai', date: '2026-06', featured: true, page: '/hearai',
    name: { zh: 'HearAI', zhHant: 'HearAI', en: 'HearAI' },
    tagline: {
      zh: '为「聋子英语」量身定制',
      zhHant: '為「聾子英語」量身打造',
      en: `For "deaf English": read it, can't hear it.`
    },
    desc: {
      zh: 'HVPT（高变异语音训练）理念，通过 AI 持续生成大量不同声线、语境的音频，让大脑真正学会识别声音，而不是记住某一个录音。每一次聆听，都是全新的声音。',
      zhHant: 'HVPT（高變異語音訓練）理念，透過 AI 持續生成大量不同聲線、語境的音訊，讓大腦真正學會辨識聲音，而不是記住某一段錄音。每一次聆聽，都是全新的聲音。',
      en: 'HVPT (High Variability Phonetic Training) uses AI to generate abundant audio with varied voices and contexts, helping the brain learn to identify sounds rather than remember a single recording. Every listen brings a new voice.'
    },
    repo: 'https://github.com/muyu66/hear-ai-flutter',
  },
  {
    slug: 'live-stream-pet', date: '2026-10', featured: false,
    name: { zh: 'LivestreamPet', zhHant: 'LivestreamPet', en: 'LivestreamPet' },
    tagline: {
      zh: '能说会道的直播伴侣',
      zhHant: '能說會道的直播夥伴',
      en: 'A witty and talkative live-streaming companion'
    },
    desc: {
      zh: '专门面向直播场景的虚拟陪伴宠物，本地语气驱动动画表演。首个角色为奇魔猪，未来可以扩展。',
      zhHant: '專門面向直播場景的虛擬陪伴寵物，本地語氣驅動動畫演出。首個角色為奇魔豬，未來可以擴充。',
      en: 'A live-streaming-focused virtual companion pet with local voice-driven animation. First character: Kimojo; future characters expandable.'
    },
    repo: 'https://github.com/su-zhuzhu/livestream-pet-zhuzhu',
  },
  {
    slug: 'mxd-bar', date: '2026-08', featured: false,
    name: { zh: '冒险岛工具条', zhHant: '冒險島工具列', en: 'MxdBar' },
    tagline: {
      zh: '冒险岛怀旧服工具Bar',
      zhHant: '冒險島懷舊服工具 Bar',
      en: 'MapleStory Classic Toolbar'
    },
    desc: {
      zh: '提供 BOSS计时、EXP效率计算、999打卡、商人刷新通知，体积只有4M。',
      zhHant: '提供 BOSS 計時、EXP 效率計算、999 打卡、商人刷新通知，體積只有 4M。',
      en: 'Provides BOSS timers, EXP efficiency calculations, 999 check-ins, and merchant refresh notifications—all in just 4 MB.'
    },
    repo: 'https://github.com/su-zhuzhu/mxd-bar',
  },
  {
    slug: 'tiny-voter', date: '2026-06', featured: false,
    name: { zh: 'TinyVoter', zhHant: 'TinyVoter', en: 'TinyVoter' },
    tagline: { zh: '轻量化投票系统', zhHant: '輕量化投票系統', en: 'Lightweight voting system' },
    desc: {
      zh: '以社区真实需求为导向的轻量化投票系统，可内嵌于软件或游戏中，作为社区共建的决策工具。用户可提交需求，社区成员通过免费票或付费票表达支持，管理员负责审核需求并推动落地实施。',
      zhHant: '以社群真實需求為導向的輕量化投票系統，可內嵌於軟體或遊戲中，作為社群共建的決策工具。使用者可提交需求，社群成員透過免費票或付費票表達支持，管理員負責審核需求並推動落地實施。',
      en: 'A lightweight voting system driven by real community needs. Embeddable in software or games, it serves as a decision-making tool for community co-building: users submit requests, members support them with free or paid votes, and admins review and drive implementation.'
    },
    repo: 'https://github.com/su-zhuzhu/tiny-voter',
  },
  {
    slug: 'company-adventure', date: '2026-06', featured: false,
    name: { zh: '公司大冒险', zhHant: '公司大冒險', en: 'Company Adventure' },
    tagline: {
      zh: '光怪陆离的公司大冒险',
      zhHant: '光怪陸離的公司大冒險',
      en: 'A Surreal Corporate Adventure'
    },
    desc: {
      zh: '放置类MMORPG 光怪陆离的公司大冒险 ~！招聘自己的 Team 去出差吧！',
      zhHant: '放置類 MMORPG 光怪陸離的公司大冒險 ~！招募自己的 Team 去出差吧！',
      en: 'Idle MMORPG: The Bizarre Corporate Adventure! Recruit your team and send them on business trips!'
    },
    repo: 'https://github.com/su-zhuzhu/company_adventure',
  },
  {
    slug: 'git-to-dailyreport', date: '2024-04', featured: false,
    name: { zh: 'git-to-dailyreport', zhHant: 'git-to-dailyreport', en: 'git-to-dailyreport' },
    tagline: { zh: '智能化工作日报', zhHant: '智慧化工作日報', en: 'Automated daily work report' },
    desc: {
      zh: '将Git日志通过大模型自动转换成每日工作报告。',
      zhHant: '將 Git 日誌透過大模型自動轉換成每日工作報告。',
      en: 'Use an LLM to automatically turn Git logs into daily work reports.'
    },
    repo: 'https://github.com/su-zhuzhu/git-to-dailyreport',
  }
];
