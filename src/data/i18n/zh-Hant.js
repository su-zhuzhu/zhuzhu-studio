/* zhuzhu studio — 繁體中文文案（台式用語）
 * 以 ./zh.js（簡體）為基準：鍵與順序必須一一对应，缺鍵會回退簡體並在 dev 控制台告警。
 * 不做機械繁簡轉換：軟體／螢幕／網路／線上／社群／指令／原始碼／回報 等採繁體區常用詞。
 */
export default {
  meta: {
    index: {
      title: 'ZHUZHU Studio',
      desc: ''
    },
    about: {
      title: '關於',
      desc: ''
    },
    hearai: {
      title: 'HearAI',
      desc: ''
    },
    byc: {
      title: 'Buy Your Country',
      desc: ''
    },
    404: {
      title: '404 · 喵？',
      desc: ''
    }
  },
  nav: {
    contact: '聯繫我們', products: '產品線',
    skip: '跳至主要內容', lang: '切換網站', menu: '選單'
  },
  /* 旗艦位櫥窗：內容全是 projects.js 的專案名 + tagline，這裡只留一個小標題 */
  showcase: {
    window: '廣告'
  },
  hero: {
    title: 'HearAI · 聽',
    sub: 'HVPT（高變異語音訓練）理念，透過 AI 持續生成大量不同聲線、語境的音訊，讓大腦真正學會辨識聲音，而不是記住某一段錄音。每一次聆聽，都是全新的聲音。',
    ctaWebsite: '前往官網',
    ctaDownload: '立即下載',
    catAlt: 'zhuzhu studio 的吉祥物：一隻比著 ✌️ 的貓咪',
    phoneAlt: '概念圖：一台直式擺放、略微向右傾的手機，螢幕裡是 HearAI 的即時字幕介面',
    screen: {
      live: '即時字幕',
      speakerA: '小林',
      speakerB: '客戶',
      lineA: '這個真的能即時對上嗎？',
      lineB: '能，延遲大概 0.4 秒。',
      partial: '辨識中',
      route: '中 → 英',
      latency: '延遲 0.4s'
    }
  },
  hearai: {
    eyebrow: 'HearAI · 聽力訓練',
    title: 'HearAI',
    lead: '透過生成式 AI 大模型提供無限素材練習聽力，隨時隨地提升你的英文程度。',
    ctaGet: '立即體驗',
    ctaGithub: '檢視原始碼 ↗',
    featTitle: '核心功能',
    f1Title: '無限聽力資源',
    f1Desc: '不定期推送由 AI 大模型生成的句子，練習素材不會用完。',
    f2Title: '多個語音大模型',
    f2Desc: '每個句子都提供多種不同音色的發音，不再只能聽懂一種聲音。',
    f3Title: '漸進式學習法',
    f3Desc: '聽覺優先，逐步喚醒沉睡的記憶，而不是從拼寫和文法開始。',
    f4Title: '記憶模型強化',
    f4Desc: '依照你的複習狀況調整之後要練什麼，把遺忘降到最低。',
    getTitle: '下載 HearAI',
    getSub: '支援 Android 和 iOS，另有藍奏雲網盤與安裝包。',
    freeLabel: '免費',
    getLanzou: '藍奏雲網盤下載',
    getBaidu: '百度網盤下載',
    getAndroid: 'Android 下載',
    endTitle: '耳朵是練出來的，不是背出來的',
    endSub: '每一輪都是新句子、新音色 —— 你練的其實是「聽」這件事本身。'
  },
  /* Buy Your Country 產品頁（pages/Byc.jsx）—— 只講玩法 */
  byc: {
    title: 'Buy Your Country',
    lead: '一張世界地圖，挑個便宜的小城開始插旗、收稅、存錢、擴張，把你的國旗鋪滿全世界 —— 別人也盯著你名下那塊地！',
    ctaPlay: '線上遊玩',
    ctaNote: '手機瀏覽器直接開',
    loopTitle: '一玩就上手',
    loopSub: '塗旗 → 收稅 → 再買，或者被別人奪走 → 國旗連成片',
    s1Title: '真實城市',
    s1Desc: '從國家級到省級、再到城市級。可以隨意購買真實世界的城市。城市價值依人口、面積、經濟綜合考量。',
    s2Title: '按報價買下',
    s2Desc: '出價必須剛好等於報價，款項從餘額扣除。餘額、可同時擁有的城市數量都有上限，先小後大。',
    s3Title: '自由稅率',
    s3Desc: '稅率可以在一定範圍內調整，每小時收割一波；再用這筆錢去買下別人的地盤！',
    s4Title: '搶 與 守',
    s4Desc: '買下的城稍不留意就會被別人出高價搶走；當然，看別人的國旗不順眼也可以照樣搶。',
    statsTitle: '即時統計',
    statCitiesLabel: '城市總數',
    statPlayersLabel: '線上玩家',
    statDealLabel: '單筆最高交易額',
    boardFlagTitle: '領先的國旗',
    boardPlayerTitle: '領先的玩家',
    boardHotTitle: '最熱門城市',
    boardValueTitle: '最有價值的城市',
    statsNote: '資料來自遊戲公開統計，每分鐘更新。',
    ruleTitle: '遊戲規則',
    r1Label: '稅率上限（%）',
    r1Note: '再貪也調不過這個數。',
    r2Label: '改稅間隔（小時）',
    r2Note: '調過一次就得等這麼久。',
    r3Label: '新買保護（分鐘）',
    r3Note: '這段時間內搶不走。',
    r4Label: '每日補貼次數',
    r4Note: '完成廣告任務可換獎勵。',
    ruleNote: '注意：日後可能適用賽季制規則。',
    endTitle: '第一座城，你打算從哪裡買起？',
    endSub: '小地方便宜、搶的人少；大城市貴得離譜，但一天的稅就夠買十座小城。越熱門的城市價格會動態漲價。'
  },
  timeline: {
    title: '不止於此',
    sub: '軟體、遊戲、AI、資料，我們一直在努力前進。',
    star: '精選'
  },
  about: {
    title: 'ZHUZHU Studio',
    sub: '小步快跑 需求驅動 擁抱開源',
    storyTitle: '我們是誰？',
    story1: 'ZHUZHU Studio 是一個獨立工作室。從 2017 年第一個用 PHP 寫的星際遠征網頁小遊戲開始，我們陸續創造或開源了 70 多個倉庫：軟體、工具、獨立遊戲、順手的小東西。',
    story2: '我們不追求大而全。一個即時字幕、一個桌面寵物、一行指令生成的工作日報——夠小、夠具體、夠好玩，就動手。',
    mascotTitle: '認識 ZHUZHU',
    mascot1: 'ZHUZHU 是工作室的象徵。它負責比 ✌️、賣萌，以及提醒你：做東西應該是一件開心的事。',
    mascot2: '原型長這樣（點擊試試）：',
    pTitle: '三件堅持的小事',
    p1: '小步快跑 — 先做出能跑的 v0.1，驗證方向後再快速迭代。',
    p2: '需求驅動 — 熱衷於把創意變成產品，技術就是用來解決問題。',
    p3: '擁抱開源 — 由社群打造，為社群服務。',
  },
  contact: {
    emailCta: '寄送電子郵件'
  },
  social: {
    github: 'GitHub', x: 'X', discord: 'Discord',
    bilibili: 'B 站'
  },
  footer: {
    vision: '小步快跑 需求驅動 擁抱開源',
    copyright: '著作專利',
    privacy: '資料隱私',
    bug: '回報 BUG',
    rights: '© 2026 ZHUZHU Studio',
  },
  misc: {
    meow: '喵~',
    nfTitle: '404 · 喵？',
    nfSub: '這隻貓走丟了。要回首頁嗎？',
    backHome: '回首頁'
  }
};
