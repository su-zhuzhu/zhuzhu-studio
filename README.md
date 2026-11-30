# zhuzhu studio 品牌官网（React + Vite + Tailwind CSS）

**本站代码与全部文案由 AI（Claude）编写维护**——你不需要手写代码，改内容只动 `src/data/` 下的内容文件。

**三语同一 URL**：语言不再进域名也不进路径（没有 `/zh/`、`/zh-hant/` 了）。首屏按 `navigator.languages` 判定——`zh-CN`/`zh` → 简体，`zh-TW`/`zh-HK`/`zh-MO`/`zh-Hant` → 繁中（按文字体系而不是地区），其余与判不出的一律默认英文；导航条 globe 菜单里手动切换后写进 cookie（`Domain=.zhuzhu.website`，三个子域共用）+ localStorage 兜底，下次沿用。换语言只改 React 状态，不跳转、导航条不重挂。

**一份 dist、一个域名**：只有 `zhuzhu.website` 部署本仓库的产物（`byc.` / `hearai.` 子域归各自的应用本体，不放这份 SPA）。`/` 首页、`/about`、`/hearai`、`/byc` 都是同一 SPA 的站内路由，切页不刷新。

## 常用命令

```bash
npm install          # 首次
npm run dev          # 开发 http://localhost:8788（热更新）
npm run build        # 构建到 dist/
npm run preview      # 本地预览构建产物
npm test             # vitest 冒烟测试（34 项，只锁结构与键，不锁句子）
```

## 改内容：只动 src/data/

| 文件 | 管什么 |
|---|---|
| `site.js` | **邮箱、GitHub/X/Discord/B站链接**（TODO 占位在这里替换）、base URL、`bycPlay`（BYC 手机页游地址）、`cookieDomain`/`cookieKey`（语言偏好存哪儿）、页脚法务链接 `footerLinks`（著作专利/数据隐私/报告 BUG/备案号；`zhOnly: true` 的只在中文站出现，备案号本身是 `text` 字段里的数据不是文案） |
| `i18n/zh.js` | 简体中文界面文案 —— **基准文件**，一种语言一个文件，不要把多种语言写在一起 |
| `i18n/zh-Hant.js` | 繁體中文（以 zh.js 为基准翻译；键与顺序必须一致，缺键运行时回退简体并在 dev 控制台点名） |
| `i18n/en.js` | 英文（同样以 zh.js 为基准） |
| `i18n/index.js` | 只做聚合 + 开发环境的三份词典键名对齐告警，一般不用改 |
| `projects.js` | 作品：增删项目、改介绍（`name/tagline/desc` 是 `{zh, zhHant, en}` 三语对象，漏写 zhHant 自动回退简体）。`date: 'YYYY-MM'` 决定**首页时间线**的节点与顺序（旧→新，取自 GitHub 建仓时间，按实际上线日可自行改）；`featured: true` 让节点变黄、标题挂"精选"；**`page: '/hearai'` 表示本站已有详情页**，产品线大菜单、抽屉和首页时间线会链到站内路由，没有 `page` 才直接开仓库（`repo` 为 `#` 时时间线的 Goto 置灰不可点） |
| `nav.js` | 导航"产品线"大菜单的矩阵定义（`name` 也是三语对象）；slug 与 `projects.js` **大小写不敏感**匹配，解析不到项目的那条线整条不渲染 |

## 目录结构

```
index.html                 Vite 入口壳（含默认英文 SEO 标签）
src/
  main.jsx / App.jsx       路由（一张 PAGES 表，语言不进 URL）与语言上下文（detectLang + storeLang）
  index.css                Tailwind v4 @theme 设计令牌 + 贴纸组件类 + 关键帧
  data/                    ↑ 内容文件（ES Module）；i18n/ 下 zh / zh-Hant / en 三个文件
  components/              Header(大菜单/语言切换·按钮) Showcase(旗舰位·工作室橱窗) Phone(通用手机外壳·竖放右倾) Timeline(首页时间线：左标题·中年月节点·右介绍) Footer Cat Reveal Sprite icons
    covers/                只放各产品的"屏幕概念图"(HearAiCover…)，一律塞进 ../Phone 的外壳，换产品不动外壳
  pages/                   Home(海报+时间线) HearAi(HearAI·橙主题) Byc(Buy Your Country·蓝黑主题) About NotFound（Works 作品页已废除）
  hooks/                   useLang(浏览器语言/cookie 判定 + 记忆) useRouteMeta(title/desc/canonical 随路由更新，不再写 hreflang)
  lib/                     i18n t()/pick() · meow.js 猫咪彩蛋
public/                    logo.* favicon apple-touch robots.txt sitemap.xml（原样拷贝进 dist）
deploy/                    deploy.mjs（调本机 ossutil 一键传 OSS）· config.example.json（拷成 config.json，已 gitignore）
legacy/                    旧零依赖静态站完整存档（不再维护）
```

## 素材分工

- `logo.svg` = 站内吉祥物（导航条 logo、关于页、404，可点击出"喵~"）；**首页大海报已不用它**，改成 `<Phone>` + `covers/` 的屏幕概念图
- 概念图是插画不是界面：`Phone.jsx` 自带 `role="img"` + `aria-label`（键 `hero.phoneAlt`）和 `data-phone`（测试钩子），cover 内部只用 div/span，**不放 `a`/`button`**；屏里的字走词典（HearAI 用 `hero.screen.*`），中英各说各话
- `Phone` 的倾斜靠自身 `style.transform: rotate(tilt)`；要加浮动动画就套一层 wrapper 只做 `translateY`（见 Home 的 `.hero-phone-float`），**两者不能写在同一层**
- `logo.jpg` = 页首 logo、og:image 分享图
- `logo.png`(1600 透明底) → `favicon.png`(64) / `apple-touch-icon.png`(180)，换图后重新 LANCZOS 缩放生成

## 发布

```bash
npm run deploy                 # vite build + 上传，一条命令
npm run deploy -- --dry        # 先看要执行什么，不碰 bucket
npm run deploy -- --prune      # 顺手删掉远端 assets/ 里本地已经没有的旧 hash 产物
```
- 上传直接驱动本机 ossutil（路径与 bucket 在 `deploy/config.json`，首次从 `config.example.json` 拷一份；这文件已 gitignore）。**AK/SK 不在仓库里**，复用 ossutil 自己 `config` 过的凭证
- 分两趟同步：`assets/*` 一年 immutable（文件名带 hash），其余（`index.html` / `logo.*` / `robots.txt` / `sitemap.xml`）`no-cache`——发版即生效，绑了 CDN 记得单独刷 `/index.html`
- 结尾读一次 bucket 静态网站设置做校验，两种坑都会点名：① 404 回落页不是 `index.html` → `/about` 直接访问报 NoSuchKey；② 回落页对了但 **返回码仍是 404** → 用户看着正常，爬虫却把这些 URL 记成 404。`npm run deploy -- --fix-website` 一条命令改成「回落 index.html + 返回 200」；不想校验加 `--no-website`
- 没用 `sync --delete`：它和 `--exclude` 同时用会把整个 `assets/` 当多余删掉。`--prune` 是自己比文件名后逐个 `rm`，只动 `assets/` 下的旧产物
- 语言偏好存在浏览器（cookie + localStorage）里，服务端不用配任何东西；老的 `/zh/*`、`/zh-hant/*` 由前端同路径剥前缀重定向（`src/App.jsx`），所以子目录不用留任何东西

## 移动端约定

- `index.html` 的 viewport 带 `viewport-fit=cover`，配套：`header` 用 `pt-[env(safe-area-inset-top)]`、抽屉底部 `pb-[max(1rem,env(safe-area-inset-bottom))]`、`main/footer` 吃左右安全区（`index.css`）。改这几处任一，记得整套都要在
- **视口高度一律用 `svh` / `dvh`，不要用 `vh`**：移动浏览器的地址栏会改变 `vh`，用 `vh` 的元素（首屏 `min-h`、抽屉 `max-h-[calc(100dvh-…)]`）会在滚动时跳一下或超出屏幕
- 可点区域最小 44px：汉堡按钮视觉 36px，靠 `before:-inset-1.5` 把热区垫到 48px；抽屉里的 `.icon-btn` 抬到 44px（导航条里仍是 30px）；页脚法务链接 `inline-flex min-h-[32px]`
- 抽屉自己滚动：`max-h-[calc(100dvh-42px-env(safe-area-inset-top))] overflow-y-auto overscroll-contain`，产品线条数多了也不会顶出屏幕、不会带动页面滚
- 触摸手感（`index.css` 顶部）：`a/button/summary` 上 `touch-action: manipulation`（去掉 ~300ms 点击延迟）+ `-webkit-tap-highlight-color: transparent`；`html { -webkit-text-size-adjust: 100% }` 防 iOS 横屏放大字号
- 全站 `user-select: none`，长文本要复制的地方加 `.selectable`（页脚邮箱/备案号已加）
- 产品线橱窗只在桌面大菜单里（`hidden md:block`）；抽屉目前是纯导航。想在手机上也要橱窗，就把 `<Showcase/>` 塞进 `#nav-drawer`

## 设计约定（给未来的 AI 维护者）

- 文案：`t(lang, key)`；动态双语字段 `{zh, en}` + `pick(lang, obj)`；zh/en 键树必须对齐，但**分文件存放**（`i18n/zh.js`、`i18n/en.js`），新增键两边一起加，dev 下漏翻会在控制台点名
- 导航条保持"薄薄一层"：条高 `min-h-[42px]`；交互盒子统一 30px 高（文字链接 `linkCls`、图标按钮 `.nav-bar .icon-btn`；抽屉里仍是 38px 触屏尺寸），条内图标 svg 的可见高度走 `var(--nav-mark)`（20px）；**品牌 logo 是例外**：`var(--nav-logo)`（24px）+ `var(--nav-logo-lift)`（-2px 上移，原图重心偏下，不抬就看着偏低）。三个值都在 `index.css` 顶部的 `:root`，调持平只改这里。文字链接字号 `.85rem`、品牌字 `.95rem`；**触发器里不放箭头字符**（▾ 已去掉，盒子是正方形，不会再被挤成圆点）。**条底部不要加黑线/阴影**，靠 brand 黄底与 paper 纸色的色差区分
- **每个应用页有自己的主题色**：变量集中在 `index.css` 的 `.theme-<app>` 块里（`--ha-*` = HearAI，取自 `C:\Web\hearai\hearai-website` 的 Flutter ColorScheme；`--byc-*` = Buy Your Country，蓝黑夜航图，取自 `C:\Web\buy-your-country`），页面内一律 `bg-[var(--ha-primary)]` 这样引用，**不要散落 hex**。新应用页照抄这块加一个 `.theme-xxx`，别复用主站的贴纸令牌
- **画在主题底色上的线另用 `--shell-on-bg`**（品牌 Studio 胶囊、汉堡描边）：主站默认是墨色，橙色主题下是 80% 白。别拿 `--shell-edge` 凑合——它在浅色表面上是对的深棕（`#4a2600`），画在橙底上看着跟没换色一样
- **浅色表面必须自带前景色**：`--shell-fg` 是"画在主题底色上的字"的颜色（橙色主题下是白），所以大菜单面板、语言菜单、抽屉白卡、橱窗卡片这些浅色区域一律用 `--shell-on-panel`，绝不继承外壳前景——否则 `/hearai` 上就是白底白字。另有 `--shell-recess`（凹进去的浅色底）与 `--shell-pop / --shell-pop-sm`（主题色硬阴影），`:root` 里的默认值等价于过去写死的 ink/paper/`--shadow-pop*`，主站观感不变
- **外壳（导航条 / 大菜单 / 抽屉 / 页脚 / 发丝线 / skip-link）一律读 `--shell-*`**，`:root` 里是主站的黄色默认值，`.theme-hearai` 把它整块覆盖成橙色。`App.jsx` 顶部的 `SHELL_BY_PATH`（`/hearai → theme-hearai`、`/byc → theme-byc`）决定最外层套哪个主题类，于是同一套 Header/Footer 在首页是黄的、在 `/hearai` 是橙的、在 `/byc` 是深蓝黑的。**改外壳颜色只改令牌，别在 Header/Footer 里写 `bg-brand`**；新增应用页 = `index.css` 加一块 `.theme-xxx`（把全套 `--shell-*` 一起覆盖掉）+ `App.jsx` 的 `SHELL_BY_PATH` 登记一行
- 应用页（如 `/hearai`）刻意不用主站的 `.sticker / .btn / .rule-soft / Paw / Phone`——它是独立设计语言；主站页面也不要反过来引用 `--ha-*`
- **新增一页要改三处**：`App.jsx` 的 `PAGES` 加一行（路由按 `LANGS × PAGES` 自动展开，三语路由一次生成）、`hooks/useRouteMeta.js` 的 `pageKey` 映射、三份词典各自的 `meta.x.{title,desc}`；应用页还要在 `projects.js` 补 `page: '/x'`。少改一处，SEO 或产品线里的链接就会静默失效
- **新增一种语言要改四处**：`hooks/useLang.js` 的 `LANGS`（code / prefix / label / html）、`data/i18n/` 加词典文件并在 `i18n/index.js` 登记、`index.html` 补一条 `hreflang`、`site.js` 的 `sites` 加子域（将来网关用）。`t()` 缺键回退简体、`pick()` 缺 `zhHant` 回退简体，所以翻译可以增量补
- **繁中前缀是 `/zh-hant` 不是 `/tw`**：繁体中文不只港澳台，按文字体系命名；语言代码 `zh-Hant`、`<html lang="zh-Hant">`、hreflang `zh-Hant` 三处一致
- **测试里不许写死文案**：`App.test.jsx` 只断言结构（区块 id、`role`、数量）与"键是否命中词典"（`copy(lang,key)` 拿期望值，缺键就抛错）。改句子、改措辞都不该让 `npm test` 变红
- 导航浮层（产品线大菜单 + 站点切换下拉）**hover 就展开，不用点**：收起走 `openMega / holdMega / dropMega`（离开触发器有 140ms 宽限期，手挪进面板会取消），另有 Esc 与"点到导航条外"兜底，触屏没有 hover 时靠点按钮展开
- 浮层进出的动画全在 CSS：`.mega-panel, .lang-panel` 默认收起，切 `.is-open` 就双向过渡（`visibility` 带延迟，收起过程才看得见）。**不要在 effect 里给浮层写行内 opacity/transform/visibility**——行内样式盖过类，浮层会再也收不起来；JS 只负责给 `.mega-item` 做错峰入场
- 大菜单面板是 **flex 自适应**（每条产品线 `flex-1 basis-[170px]`、旗舰位 `flex-[1.15] basis-[220px]`），列数跟着 `nav.js` 实际条数走，别改回写死的 `grid-cols-[repeat(N,1fr)_1.15fr]`——nav 一改条数就会空出一栏、旗舰位不贴右缘。`Header.jsx` 里的 `lines` 已经过滤掉"所有 slug 都解析不到项目"的产品线（连标题都不渲染），并把 `nav.js` 的 slug 与 `projects.js` 做**忽略大小写**匹配
- **旗舰位 = `Showcase.jsx` 工作室橱窗**（不再显示单个产品，所以 `mega.badge`/`mega.cta` 已删）：一只玻璃陈列柜 —— 铭牌（小标题 + `n/N` 页码）/ 橱窗（一件展品：emoji + 项目名 + `desc` 描述两行截断；**高度由内容撑**，展品留在正常流里而不是 absolute）/ 隔板。**一页一件**，每 2.8s 自动翻页（`Showcase.jsx` 的 `TICK`），翻页动画是 `.showcase-page` 从右侧推进。展品就是 `projects.js`，加产品自动多一页；除小标题 `showcase.window` 外不占词典。`prefers-reduced-motion` 下不自动翻页、停在第一件
- 语言只由路径前缀 `/zh` 决定，**没有运行时切换器**；站点切换菜单链接用 `pathFor(lang, path)`
- **全站文字不可选中**：`index.css` 的 `body { user-select: none }`（`user-select` 会继承，组件里不用再加 `select-none`）。要让人复制的字（版权行、邮箱、备案号）加 `.selectable` 开口子
- 浮层热区：trigger 与浮层之间**不能留不属于任何元素的缝**——绝对定位的子元素不算父元素热区，鼠标穿过缝会触发父级 `mouseleave`。语言菜单的做法是外壳 `top-full` + `pt-2`（透明衬垫补上视觉间距），再加 160ms 收起宽限期；hover 已展开时点击只保留"展开"语义，别 toggle
- 颜色只用 `@theme` 令牌（brand/ink/paper/pinky…），黄底文字用 `text-ink`
- 动效必须尊重 `prefers-reduced-motion`（CSS 总开关 + `reducedMotion()`）
- Motion 已本地打包（npm 依赖），**不再有任何运行时 CDN 引用**
- 改完跑 `npm test` + `npm run build` 双绿再交付
