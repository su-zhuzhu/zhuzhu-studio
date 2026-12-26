# zhuzhu studio 品牌官网（React + Vite + Tailwind CSS）

**本站代码与全部文案由 AI（Claude）编写维护**——你不需要手写代码，改内容只动 `src/data/` 下的内容文件。
**约定与需求只写在这份 README 里，不要写进源码注释**；代码里只允许留下"这块是什么"的结构性标签。

**三语同一 URL**：语言不再进域名也不进路径（没有 `/zh/`、`/zh-hant/` 了）。判定顺序是 **记住的选择（cookie → localStorage）→ 浏览器语言 `navigator.languages` → 默认英文**；`zh` 按文字体系分流（`zh-TW`/`zh-HK`/`zh-MO`/`zh-Hant` → 繁中，其余含裸 `zh`、`zh-CN` → 简中），认不出的一律英文。导航条 globe 菜单里手动切换后写回 cookie（`Domain=.zhuzhu.website`，三个子域共用）+ localStorage 兜底，下次沿用。换语言只改 React 状态，不跳转、导航条不重挂，所以动画不闪。

**一份 dist、一个域名**：只有 `zhuzhu.website` 部署本仓库的产物（`byc.` / `hearai.` 子域归各自的应用本体，不放这份 SPA）。`/` 首页、`/about`、`/hearai`、`/byc` 都是同一 SPA 的站内路由，切页不刷新。

## 常用命令

```bash
npm install          # 首次
npm run dev          # 开发 http://localhost:8788（热更新）
npm run build        # 构建到 dist/
npm run preview      # 本地预览构建产物
npm test             # vitest 冒烟测试（只锁结构与键，不锁句子、不锁可调常量）
```

## 改内容：只动 src/data/

| 文件 | 管什么 |
|---|---|
| `site.js` | **邮箱、GitHub/X/TikTok/B站/小红书链接**（带 `TODO` 的都是占位符，上线前只改这一个文件；`social` 数组的顺序就是页首图标顺序，新增一家要同时补 `icons.jsx` 的图形和三份词典的 `social.<key>`；条目上的 `langs` 限定只在哪些语言显示，不写则所有语言显示——简中只显示 B站/小红书/GitHub，繁中与英文只显示 TikTok/X/GitHub）、base URL、`bycPlay`（BYC 手机页游地址，那个子域是游戏本体）、**`hearaiStatApi`**（HearAI 页「实时数据」的统计接口：GET 一个 `{code, message, data}`，`code` 必须是 `0`；本机调试指 `http://127.0.0.1:3000/api/stats/info`，上线换公网地址并让服务端放行 CORS）、`cookieDomain`/`cookieKey`/`storageKey`（语言偏好存哪儿：cookie 优先，写不进时——`file://`、隐私模式——退回 localStorage 同名键）、页脚法务链接 `footerLinks`（著作专利/数据隐私/报告 BUG/备案号；`zhOnly: true` 的只在简中站出现，备案号是 `text` 字段里的**数据**不是文案，所以不进词典） |
| `i18n/zh.js` | 简体中文界面文案 —— **基准文件**，一种语言一个文件，不要把多种语言写在一起 |
| `i18n/zh-Hant.js` | 繁體中文（以 zh.js 为基准翻译；键与顺序必须一致，缺键运行时回退简体并在 dev 控制台点名） |
| `i18n/en.js` | 英文（同样以 zh.js 为基准） |
| `i18n/index.js` | 只做聚合 + 开发环境的三份词典键名对齐告警，一般不用改 |
| `projects.js` | 作品：增删项目、改介绍（`name/tagline/desc` 是 `{zh, zhHant, en}` 三语对象，漏写 zhHant 自动回退简体）。`date: 'YYYY-MM'` 决定**首页作品卡片**的顺序（新→旧，取自 GitHub 建仓时间，按实际上线日可自行改）；`featured: true` 让卡片标题后挂一枚"精选"胶囊（改版前是给时间线节点染色，节点已经没了）；**`page: '/hearai'` 表示本站已有详情页**，产品线大菜单、抽屉和整张卡片会链到站内路由且**不带 `target=_blank`**，没有 `page` 才直接开仓库（`repo` 为 `#` 或空时卡片整张置灰不可点，且必须是 `<span>` 不是 `<a>`）；**`downloads: [{ key, url, code }]` 是应用页"获取清单"的下载地址**（HearAI 的直接下载 / 蓝奏云 / 百度网盘就在这儿）——`key` 是词典里的 `hearai.get*` 键，数组顺序就是清单顺序，`url` 写成 `'#'` 或留空时该项自动回落到 `repo`，所以没填也不会有死链；**网盘要密码的就填 `code`**（提取码），清单里会多出一枚"提取码 xxxx"胶囊，点一下写进剪贴板并回显已复制（全站 `user-select: none`，不给人手选 4 个字符）；`code` 留空就没有胶囊——百度网盘那种 `?pwd=` 自动填好的链接不用填 |
| `mcfsd.json` | McFSD 页面（`/mcfsd`）的进度追踪配置：`milestones` 是 `{ version, finished, content }[]`，`version` 是版本号数字（页面上显示为 `v1`、`v2`…），不需要写进度百分比——条上的位置按 `(version - 最小 version) / (最大 version - 最小 version) × 100%` 自动均匀分布（最小 version 贴最左、最大 version 贴最右），`finished` 是布尔值：所有里程碑（含 `false` 或漏写的）都会按位置画在**同一条横向进度条**上，内容和版本号在条上下交错排列（窄屏可横向滚动），但只有 `finished: true` 的项计入进度填充和右上角“里程碑 v2”（取已完成项的最大 version）——未完成项用空心圆点和弱化文字表示；`content` 写成 `{ zh, zhHant, en }` 三语对象（缺的语种按 `pick()` 规则回退，也兼容旧字符串写法）。`weightsUrl` 是“下载权重”按钮地址，留空或 `'#'` 时回落到项目仓库的 releases 页 |
| `nav.js` | 导航"产品线"大菜单的矩阵定义（`name` 也是三语对象）；slug 与 `projects.js` **大小写不敏感**匹配（不归一化就会安静地少一项、没有任何报错），解析不到项目的那条线整条不渲染。`slugs` 条目可以是裸字符串，也可以写成 `{ slug: 'xxx', tag: 'new' }`（`tag` 只认 `'new'` / `'hot'`，大小写不敏感）在菜单项名字后挂一枚小胶囊，大菜单与抽屉共用；标签文字走词典 `nav.tagNew` / `nav.tagHot` |

## 目录结构

```
index.html                 Vite 入口壳（含默认英文 SEO 标签）
src/
  main.jsx / App.jsx       路由（一张 PAGES 表，语言不进 URL，不 × 语言展开）与语言上下文（detectLang + storeLang）
  index.css                Tailwind v4 @theme 设计令牌 + 贴纸组件类 + 关键帧
  data/                    ↑ 内容文件（ES Module）；i18n/ 下 zh / zh-Hant / en 三个文件
  components/              Header(大菜单 + 语言切换，菜单项是按钮不是链接) Phone(通用手机外壳·竖放右倾) Cards(首页作品卡片：两列等大·name+tagline+desc) Footer Cat Reveal Sprite icons
    covers/                只放各产品的"屏幕概念图"(HearAiCover…)，一律塞进 ../Phone 的外壳，换产品不动外壳
  pages/                   Home(海报+作品卡片) HearAi(HearAI·橙主题) Byc(Buy Your Country·蓝黑主题) McFSD(Maplestory Classic FSD·森林绿主题) About NotFound（Works 作品页已废除）
  hooks/                   useLang(浏览器语言/cookie 判定 + 记忆) useRouteMeta(title/desc/canonical 随路由更新，不写 hreflang)
  lib/                     i18n t()/pick() · meow.js 猫咪彩蛋
public/                    logo.* favicon apple-touch robots.txt sitemap.xml（原样拷贝进 dist）
deploy/                    deploy.mjs（调本机 ossutil 一键传 OSS）· config.example.json（拷成 config.json，已 gitignore）
```

## 素材分工

- `logo.svg` = 站内吉祥物（导航条 logo、关于页、404，可点击出"喵~"）；**首页大海报已不用它**，改成 `<Phone>` + `covers/` 的屏幕概念图
- 概念图是插画不是界面：`Phone.jsx` 自带 `role="img"` + `aria-label`（键 `hero.phoneAlt`）和 `data-phone`（测试钩子），cover 内部只用 div/span，**不放 `a`/`button`**；屏里的字走词典（HearAI 用 `hero.screen.*`），中英各说各话
- `Phone` 的倾斜靠自身 `style.transform: rotate(tilt)`；要加浮动动画就套一层 wrapper 只做 `translateY`（见 Home 的 `.hero-phone-float`），**两者不能写在同一层**，否则动画会盖掉 rotate、手机突然站直
- `mcfsd-cover.jpg` = McFSD 页的大封面（`public/`，原图检测框截图），页面上只叠“访问 GitHub / 下载权重”两个按钮
- `logo.jpg` = 页首 logo、og:image 分享图
- `logo.png`(1600 透明底) → `favicon.png`(64) / `apple-touch-icon.png`(180)，换图后重新 LANCZOS 缩放生成
- `icons.jsx` 是内联 SVG path（24 viewBox，`stroke=currentColor`）；小红书那枚画成"圆角方块 + 红字"，因为其余几家都是纯图形，只有汉字认得出

## 发布

```bash
npm run deploy                 # vite build + 上传，一条命令
npm run deploy -- --dry        # 先看要执行什么，不碰 bucket
npm run deploy -- --prune      # 顺手删掉远端 assets/ 里本地已经没有的旧 hash 产物
```
- 上传直接驱动本机 ossutil（路径与 bucket 在 `deploy/config.json`，首次从 `config.example.json` 拷一份；这文件已 gitignore）。**AK/SK 不在仓库里**，复用 ossutil 自己 `config` 过的凭证
- 分两趟同步：`assets/*` 一年 immutable（文件名带 hash），其余（`index.html` / `logo.*` / `robots.txt` / `sitemap.xml`）`no-cache`——发版即生效，绑了 CDN 记得单独刷 `/index.html`
- 脚本只管传文件，不动 bucket 的任何设置（静态网站/权限/生命周期都在你自己手里）
- 没用 `sync --delete`：它和 `--exclude` 同时用会把整个 `assets/` 当多余删掉。`--prune` 是自己比文件名后逐个 `rm`，只动 `assets/` 下的旧产物
- 语言偏好存在浏览器（cookie + localStorage）里，服务端不用配任何东西
- 老的 `/zh/*`、`/zh-hant/*` 已被搜索引擎收录过，而 OSS 上做不了 nginx 那种 301，所以由 `src/App.jsx` 在**同路径剥前缀重定向**，访客不会掉进猫咪 404；子目录不用留任何东西

## 移动端约定

- `index.html` 的 viewport 带 `viewport-fit=cover`，配套：`header` 用 `pt-[env(safe-area-inset-top)]`、抽屉底部 `pb-[max(1rem,env(safe-area-inset-bottom))]`、`main/footer` 吃左右安全区（`index.css`）。改这几处任一，记得整套都要在
- **视口高度一律用 `svh` / `dvh`，不要用 `vh`**：移动浏览器的地址栏会改变 `vh`，用 `vh` 的元素（首屏 `min-h`、404 的 `min-h-[calc(100svh-var(--nav-bar))]`、抽屉 `max-h-[calc(100dvh-…)]`）会在滚动时跳一下或超出屏幕
- 可点区域最小 44px：汉堡按钮视觉 36px，靠 `before:-inset-1.5` 把热区垫到 48px；抽屉里的 `.icon-btn` 抬到 44px（导航条里仍是 30px）；页脚法务链接 `inline-flex min-h-[32px]`
- 抽屉自己滚动：`max-h-[calc(100dvh-42px-env(safe-area-inset-top))] overflow-y-auto overscroll-contain`，产品线条数多了也不会顶出屏幕、不会带动页面滚
- 触摸手感（`index.css` 顶部）：`a/button/summary/[role=button]` 上 `touch-action: manipulation`（去掉 ~300ms 点击延迟）+ `-webkit-tap-highlight-color: transparent`；`html { -webkit-text-size-adjust: 100% }` 防 iOS 横屏放大字号
- 全站 `user-select: none`，长文本要复制的地方加 `.selectable`（页脚备案号已加）
- 抽屉目前是纯导航（大菜单的产品线在抽屉里退化成 `<details>` 折叠），手机上没有橱窗

## 设计约定（给未来的 AI 维护者）

### 文案与语言
- 文案：`t(lang, key)`；动态三语字段 `{zh, zhHant, en}` + `pick(lang, obj)`；zh / zh-Hant / en 键树必须对齐，但**分文件存放**，新增键三份一起加，dev 下漏翻会在控制台点名
- 回退顺序：`t()` 是 当前语言 → en → zh → 键名；`pick()` 是 当前语言 → （繁中漏写先退简体）→ en。缺键时 `t()` 会把**键名印到屏幕上**，所以测试用 `copy()` 拿期望值、缺键直接抛错
- **测试里不许写死文案**：`App.test.jsx` 只断言结构（区块 id、`role`、数量）与"键是否命中词典"。改句子、改措辞都不该让 `npm test` 变红
- `<html lang>` 用 BCP 47：`en` / `zh-CN` / `zh-Hant`。繁中**按文字体系命名**（`zh-Hant`，不是 `/tw` 也不是 `zh-TW`），语言代码、`html` 字段、`<html lang>` 三处一致
- 根域 cookie 只在"当前主机确实是它的子域"时才写 `Domain=`，否则浏览器直接丢掉这条 cookie（localhost 上写 `.zhuzhu.website` 就是白写），此时退回主机名自己的 cookie
- `useRouteMeta` 只管 `title / description / og:title / og:description / og:url / canonical / html lang`；**不写 hreflang**（同一个 URL 不因语言给出不同内容，写了反而是错的）。canonical 就是 `site.js` 的 `base` + 路径，没有语言前缀要处理

### 路由与新增页面
- 语言不进 URL ⇒ 路由就是 `App.jsx` 里的一张 `PAGES` 表，不按语言 × 展开
- **换页必回顶部**：`App.jsx` 里一个 effect 在 `pathname`（或 hash 被清掉）变化时 `window.scrollTo({ top: 0, left: 0, behavior: "instant" })`。`behavior` 必须写死 `instant`：`index.css` 顶部 `html { scroll-behavior: smooth }`，不写就把"回顶部"动画成一段慢滚，新页内容边滚边渲染很难看。**URL 带 hash 时这段直接 return**，滚动归下面那条锚点 effect，两边都动手就会停在中间
- **`<Link to="/hearai#hearai-get">` 这种跨页锚点，React Router 只管换 URL 不管滚**（v6 没有 `ScrollRestoration`），所以 `App.jsx` 里有一段 effect：`hash` 变了就在接下来的几帧里找同名 id 的元素 `scrollIntoView`。锚点 id 必须和 `section` 的 `id` 一致，目标区块自己带 `scroll-mt-*` 给导航条让位（`#hearai-get` 是 74px）；同页的 `href="#x"` 走浏览器原生跳转，两段逻辑落到同一个元素上，不冲突。`prefers-reduced-motion` 下换成瞬时滚动
- **新增一页要改四处**：`App.jsx` 的 `PAGES` 加一行、`hooks/useRouteMeta.js` 的 `pageKey` 映射、三份词典各自的 `meta.x.{title,desc}`、`public/sitemap.xml` 加一条 `<url>`（一份 dist 一个域名，每个页面只有一条记录）。应用页还要在 `projects.js` 补 `page: '/x'`，并在 `index.css` 加一块 `.theme-xxx` + `App.jsx` 的 `SHELL` 登记一行。少改一处，SEO、站点地图或产品线里的链接就会静默失效
- **新增一种语言要改两处**：`hooks/useLang.js` 的 `LANGS`（code / label / html）+ `data/i18n/` 加词典文件并在 `i18n/index.js` 登记。URL、hreflang、子域都不用碰
- 404 页撑满一屏（`min-h-[calc(100svh-var(--nav-bar))]`），让页脚正好接在视口底部；`App.jsx` 已有一层 `<main id="main">`，页面内一律 `section`，**不要嵌套 main**

### 主题与颜色
- 颜色只用 `@theme` 令牌（brand/ink/paper/pinky…），黄底文字用 `text-ink`
- **每个应用页有自己的主题色**：变量集中在 `index.css` 的 `.theme-<app>` 块里（`--ha-*` = HearAI，取自 `C:\Web\hearai\hearai-website` 的 Flutter ColorScheme；`--byc-*` = Buy Your Country，蓝黑夜航图，取自 `C:\Web\buy-your-country`；`--mc-*` = Maplestory Classic FSD，森林绿/暗夜主题），页面内一律 `bg-[var(--ha-primary)]` 这样引用，**不要散落 hex**。新应用页照抄这块加一个 `.theme-xxx`，别复用主站的贴纸令牌
- **外壳（导航条 / 大菜单 / 抽屉 / 页脚 / 发丝线）一律读 `--shell-*`**，`:root` 里是主站的黄色默认值，`.theme-hearai` / `.theme-byc` 把**全套 `--shell-*` 一起覆盖掉**。`App.jsx` 的 `SHELL`（`/hearai → theme-hearai`、`/byc → theme-byc`）决定最外层套哪个主题类，于是同一套 Header/Footer 在首页是黄的、在 `/hearai` 是橙的、在 `/byc` 是深蓝黑的。**改外壳颜色只改令牌，别在 Header/Footer 里写 `bg-brand`**
- **浅色表面必须自带前景色**：`--shell-fg` 是"画在主题底色上的字"的颜色（橙色主题下是白），所以大菜单面板、语言菜单、抽屉白卡这些浅色区域一律显式写 `--shell-on-panel` / `--shell-card`，绝不继承外壳前景——否则 `/hearai` 上就是白底白字。硬阴影走 `--shell-pop`
- **画在主题底色上的线单独走 `--shell-on-bg`**（品牌 Studio 胶囊、汉堡描边）：主站默认是墨色，橙色主题下是 80% 白。别拿 `--shell-edge` 凑合——它在浅色表面上是对的深棕（`#4a2600`），画在橙底上看着跟没换色一样
- 应用页（如 `/hearai`）刻意不用主站的 `.sticker / .btn / .rule-soft / Paw / Phone`——它是独立设计语言；主站页面也不要反过来引用 `--ha-*`
- BYC 顶部 120px 完全留纯色（`--byc-bg` = `--shell-bg`，导航条和海报是连续一块，交界不会长出网格花纹）；这个 120px 与 `:root` 的 `--hero-band` 同值，改一处要连着看 `pages/Byc.jsx` 的 `GRID`

### 导航条与浮层
- 导航条保持"薄薄一层"：条高 `min-h-[42px]`（`--nav-bar`）；交互盒子统一 30px 高（文字链接 `linkCls`、图标按钮 `.nav-bar .icon-btn`；抽屉里仍是 38px 触屏尺寸），条内图标 svg 的可见高度走 `var(--nav-mark)`（20px）；**品牌 logo 是例外**：`var(--nav-logo)`（24px）+ `var(--nav-logo-lift)`（-3px 上移，原图重心偏下，不抬就看着偏低）。这几个值都在 `index.css` 顶部的 `:root`，调持平只改这里。文字链接字号 `.85rem`、品牌字 `.95rem`；**触发器里不放箭头字符**（▾ 已去掉，盒子是正方形，不会再被挤成圆点）。**条底部不要加黑线/阴影**，靠 brand 黄底与 paper 纸色的色差区分
- 条右侧的图标只有 **`SITE.social` + 语言切换**，不放邮件图标；社交按当前语言从 `site.js` 的 `langs` 过滤（简中 = B站 / 小红书 / GitHub，繁中与英文 = TikTok / X / GitHub），别在组件里按语言写死 key；社交再加就会顶到 768px 断点的宽度上限，要加全局邮箱入口请放页脚，别塞回薄条
- 文字链接和按钮都用 `inline-flex` + 固定高度，跟条内图标按钮同高，避免一个是行盒一个是块盒造成错位
- 浮层（产品线大菜单 + 语言下拉）**hover 就展开，不用点**：收起走 `openMega / holdMega / dropMega`（离开触发器 140ms 宽限期，手挪进面板会取消），另有 Esc 与"点到导航条外"兜底；触屏没有 hover，所以点按钮也算展开
- 面板不是按钮的子节点，鼠标从按钮挪向面板会先触发按钮的 `mouseleave` ⇒ **收起必须有宽限期**，否则一路挪过去就把面板关掉了
- 浮层热区：trigger 与浮层之间**不能留不属于任何元素的缝**——绝对定位的子元素不算父元素热区，鼠标穿过缝会触发父级 `mouseleave`。语言菜单的做法是外壳 `top-full` + `pt-2`（透明衬垫补上视觉间距），再加 160ms 收起宽限期；hover 已展开时点击只保留"展开"语义，**别 toggle**
- 进出动画全在 CSS：`.mega-panel, .lang-panel` 默认收起，切 `.is-open` 就双向过渡（`visibility` 带延迟，收起过程才看得见）。**不要在 effect 里给浮层写行内 opacity/transform/visibility**——行内样式盖过类，浮层会再也收不起来；JS 只负责给 `.mega-item` 做错峰入场
- 大菜单面板是 **CSS grid 自适应**（`grid-cols-[repeat(auto-fit,minmax(240px,1fr))]` + `gap-x-10 gap-y-6`，列宽随容器等分、放不下自动换行，列间隙直接生效），列数跟着 `nav.js` 实际条数走；不要改回写死的 `grid-cols-[repeat(N,…)]`（nav 一改条数就会空出一栏），也不要再塞右侧留白伪元素或空 `<aside>`。菜单项的项目名与 tagline 都单行截断（`truncate`，tagline 带 `title` 悬浮显示全文），不会折成两行。`Header.jsx` 的 `lines` 已过滤掉"所有 slug 都解析不到项目"的产品线（连标题都不渲染，否则白撑一栏宽度）
- 旗舰位橱窗 `Showcase.jsx` 已删除；`showcase.*` 词典键与 `.showcase-page` 样式一起清掉了，别再往大菜单里塞橱窗组件

### 首页与作品卡片
- **紧贴导航条往下的这一段（`--hero-band`，120px）只能是纯色**，不放任何装饰（爪印、网格都算）。装饰层用 `mask-image` 按 `--hero-band` 收顶，这样位置再怎么调也漏不进相邻带；**不要用负 `top`（`-top-*`）让装饰探出 section 上沿**——`overflow-hidden` 会把它裁在导航条下沿上，看起来像半个脚印压着一条边
- 首页作品区是**卡片不是时间轴**了（`components/Cards.jsx`，年+月节点和脊柱那套连 `.tl-list / .tl-rail` 一起删了）：`projects.js` 按 `date` 倒序，桌面 `md:grid-cols-2` 一行两张、手机单列，**所有卡片等大**。之前试过的"一大五小" bento（大卡 `col-span-2 row-span-2`）已经否掉了，别再改回去。**首页只显示最新的 N 张卡**（`Cards.jsx` 的 `LIMIT`，当前 8，按 `date` 倒序后截取；数量可随时调整，测试不锁这个值），`projects.js` 里多出来的旧项目不上首页；`Reveal` 的错峰 `i % 2` 跟一行的列数一致
- **卡片画 `name` + `tagline` + `desc`**：标题和 tagline **水平居中**，`desc` **居左**（整段居中会把每行切成不一样的长度，读起来是锯齿）。`featured` 的在标题后挂"精选"胶囊——卡片既然无边框，胶囊也就不描边，只留 `bg-brand`。年+月节点和单独的 Goto 链接都不进卡片：**整张卡就是链接**，三态和原来一样——`page` → 站内 `<Link>`、只有 `repo` → 外链新标签、两者都拿不到 → `<span aria-disabled>` 置灰
- **卡片固定高度 `h-[260px]`**：等高是卡片自己的属性，不靠 grid 把一行拉伸齐平；`desc` 走 `line-clamp-5` + 卡片 `overflow-hidden`，长句子（英文的 `desc` 普遍 5 行往上）截断收尾，不会撑出半行压在边沿上。要改高度就连着看 clamp 行数
- **卡片不要边框、不要硬阴影**：`border-[3px] border-ink` + `--shadow-pop` 那套贴纸语言是按钮 / 大菜单 / `.sticker` 用的，作品卡是白卡 + `rounded-[24px]` + `--shadow-soft`，hover 只上浮 2px 并把阴影加深，靠阴影和纸底色差分层
- 卡片的 hover 位移和阴影写在**内层链接**上，不要写回 `.reveal` 那层：`.reveal.in { transform: none }` 和 `hover:-translate-*` 抢的是同一个 `transform`，写在一起 hover 就不动了
- **Tailwind 的 order / 栅格类名必须写成字面量，不要拼字符串**——JIT 扫不到动态 class
- `prefers-reduced-motion` 必须尊重（CSS 总开关 + `reducedMotion()`）；Motion 已本地打包（npm 依赖），**不再有任何运行时 CDN 引用**
- 改完跑 `npm test` + `npm run build` 双绿再交付

### HearAI 页的统计卡
- 页面收尾不再是口号，是 `#hearai-stats` 三格统计：**语句库总数 `totalSentenceCount` / 语句库更新时间 `sentenceUpdatedAt` / 累计学习次数 `userSentenceTotalCount`**（这一格字段名叫句子数、标签写的是次数，接服务端时先确认口径到底数的是句子还是学习次数）。字段名跟 HearAI 服务端返回的一一对上；`STATS` 数组在 `pages/HearAi.jsx` 顶部，现在只剩三列：`key` = 服务端字段、`label` = 词典里的 `hearai.stat*` 键、`fmt` = 画法，**数值全部来自接口**
- **数值是从 `SITE.hearaiStatApi` 拉的真数据，不再是写死的常量**：`useEffect` 里一次 GET，**只有 `code === 0` 且带 `data` 才采纳**（HTTP 非 2xx、`code` 非 0、网络失败都算没拿到）。没拿到时三格画 `—` 占位，标签和整块照常渲染——不藏区块，也不留假数字。标题与三个标签在三份词典的 `hearai.stats*`，改地址不用翻文案
- 拉取带 `AbortController`：卸载就取消，React StrictMode 下 effect 双跑也不会留两个在飞的请求
- **接口和主站不同 origin，服务端必须放行 CORS**（`Access-Control-Allow-Origin` 要给 `zhuzhu.website`），否则浏览器拿到 200 也把响应体拦掉，页面只剩占位符。`hearaiStatApi` 现在指本机 `http://127.0.0.1:3000/api/stats/info`，**上线前换成公网地址**
- **已知未通**：`hearai-api` 目前不返 `Access-Control-Allow-Origin`，所以这三格在线上看到的就是 `—`，**这是服务端待办、不是主站的 bug**（`curl` 同一个地址是 200 + `code: 0`，浏览器才被拦）。排查时先确认响应头，再怀疑主站。放行 CORS 之外还有第二条路：把 `hearaiStatApi` 改成相对路径 `/api/stats/info`，开发走 Vite `server.proxy`、生产走同域反代，浏览器就压根不跨域
- 测试一律不联网：`beforeAll` 把 `globalThis.fetch` 换成永远失败的桩（所以 `/hearai` 那条只断言标签与三格存在，不断言数字）。要数据就在那条用例里临时换掉再还原——成功路径锁格式化，另一条锁 `code` 非 0 只剩占位、区块不消失
- `fmt` 决定怎么画：`count` 走千分位分组（`toLocaleString("en-US")`，三语同一写法），`ymd` 把 `20260202` 这种 8 位整数画成 `2026-02-02`。**服务端给的是 `number` 不是日期字符串**，所以 `showStat` 先 `padStart(8, "0")` 再切，别拿 `new Date(value)` 凑——那会把 2026 万毫秒当成 1970 年
- 数字用 `font-mono` + `tabular-nums`；`<dl>` 里 `dt`（标签）在上、`dd`（数值）在下，HTML 规定 `dt` 必须在 `dd` 前面，想换成数值在上就改 flex 顺序，别把标签写成 `<p>` 混进列表
- 统计卡**排在获取清单之前**（`#hearai-stats` 在 `#hearai-get` 上面，测试锁这个先后）。原来的收尾口号段连同 GitHub / 邮箱两个 CTA 一起撤了，`hearai.ctaGithub` 与 `contact.emailCta` 两个键暂时没人读；**于是 `SITE.email` 在站内没有任何入口**（导航条、页脚、HearAI 页都没有），要恢复邮箱就放页脚

### BYC 产品页的事实来源
- 玩法细节都对着 `byc-client` / `byc-server` 的实际行为：城市有面积 / 人口 / 热度 / 报价，出价必须等于报价，税率 0–30，每小时按公式产税并要手动收取，改税率要等 6 小时，新买的城 10 分钟内抢不走，连成一片的同旗合并成一面旗，只有市级区域能画旗。**只讲玩法，不讲怎么开发**
- 页面上的数值与公式是产品常量（`STEPS` / `RULES` / `HOT` 等），句子在 i18n 的 `byc.*`；改数值不用翻文案
- `STATS` / `FLAGS` / `PLAYERS` / `HOT` / `VALUE` 目前都是**演示数据**，接上服务端结算后整体替换
- 热度榜就是城市报价公式里的 `hot`：抢的人越多越高，越高越贵；"最有价值"= 当前报价最高，报价由基础价值 / 热度 / 税率一起算出
- 旗帜榜只显示 ISO 国别码（Windows 等平台不渲染地区指示符旗帜）。要显示旗帜就把 `emoji` 字段加回 `FLAGS` 并**同时保留 code** 作为兜底
