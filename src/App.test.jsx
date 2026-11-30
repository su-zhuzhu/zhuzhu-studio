import { describe, it, expect, beforeAll, afterEach } from "vitest";
import { render, fireEvent, cleanup, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import { t, pick } from "./lib/i18n";
import {
  LANGS,
  detectLang,
  langFromNavigator,
  readStoredLang,
  storeLang,
} from "./hooks/useLang";
import DICT from "./data/i18n";
import PROJECTS from "./data/projects";
import NAV from "./data/nav";
import SITE from "./data/site";

/* 冒烟测试只锁「结构 + 键有没有命中」，绝不锁句子。
 * 文案随时会改口径，把字面量写进断言就等于给每次改写都上一道枷锁。
 * copy() 用词典自身当期望值，并在键缺失（t() 会回退成键名）时直接报错。
 */
const copy = (lang, key) => {
  const v = t(lang, key);
  if (v === key) throw new Error(`文案键缺失：${lang}.${key}（zh/en 键树要一一对应）`);
  return v;
};

const at = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

/* 语言现在存在浏览器里：cookie 优先、localStorage 兜底。测试摆 localStorage 就够
   （afterEach 会把两处都清掉，否则上一条用例的选择会串进来）。 */
const remember = (code) => localStorage.setItem(SITE.storageKey, code);
/* 假装浏览器语言：只换 navigator.languages，其余留给 jsdom */
const browserLangs = (...list) =>
  Object.defineProperty(navigator, "languages", { value: list, configurable: true });
const q = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const main = () => document.querySelector("main");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const leaves = (o, p = "", out = []) => {
  for (const [k, v] of Object.entries(o)) {
    const key = p ? p + "." + k : k;
    typeof v === "object" && v !== null ? leaves(v, key, out) : out.push(key);
  }
  return out;
};

beforeAll(() => {
  /* jsdom 里没有 index.html，useRouteMeta 只改已存在的标签；补上壳子里那几个 SEO 位 */
  document.head.insertAdjacentHTML(
    "beforeend",
    [
      '<meta name="description" content="">',
      '<meta property="og:title" content="">',
      '<meta property="og:description" content="">',
      '<link rel="canonical" href="">',
      '<meta property="og:url" content="">',
    ].join(""),
  );

  // 让 reducedMotion() 为真：Header 的弹簧动画整体跳过，断言只看类名切换
  window.matchMedia = (query) => ({
    matches: true,
    media: query,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
  });
});

afterEach(() => {
  cleanup();
  localStorage.removeItem(SITE.storageKey);
  document.cookie = `${SITE.cookieKey}=; Path=/; Max-Age=0`; // 主机名级 cookie，与 storeLang 的写法对应
  try {
    delete navigator.languages; // 收回 browserLangs 打的补丁
  } catch {
    /* jsdom 的内置值删不掉就算了，下面的 defineProperty 每次都会覆盖 */
  }
});

describe("英文站（默认）", () => {
  it("/：hero 结构与两个 CTA，文案取自 en 词典", () => {
    at("/");
    expect(document.documentElement.lang).toBe("en");
    expect(document.getElementById("hero-title")?.textContent).toBe(
      copy("en", "hero.title"),
    );
    expect(q("main .btn").length).toBeGreaterThanOrEqual(2);
    // SEO 位随路由更新（值来自词典，不写死句子）
    expect(document.querySelector('meta[name="description"]').getAttribute("content")).toBe(
      copy("en", "meta.index.desc"),
    );
    expect(document.querySelector('link[rel="canonical"]').getAttribute("href")).toBe(
      `${SITE.base}/`,
    );
  });

  it("大海报：右倾手机概念图，屏幕文字来自词典，吉祥物 SVG 已撤下", () => {
    at("/");
    const phone = document.querySelector("main [data-phone]");
    expect(phone).toBeTruthy();
    expect(phone.getAttribute("aria-label")).toBe(copy("en", "hero.phoneAlt"));
    expect(phone.style.transform).toContain("rotate"); // 倾斜挂在外壳上
    expect(phone.classList.contains("select-none")).toBe(true); // 插画不参与拖选
    expect(phone.textContent).toContain(copy("en", "hero.screen.live"));
    // 整块是插画：里面不该有可聚焦元素，也不该再有 logo.svg
    expect(q("a, button", phone).length).toBe(0);
    expect(document.querySelector('main img[src="/logo.svg"]')).toBe(null);
  });

  it("大海报爪印：收在导航条相邻带以下，紧贴导航条那一段只有纯色", () => {
    at("/");
    const paws = q('main use[href="#zz-paw"]').map((u) => u.closest("svg"));
    expect(paws.length).toBeGreaterThanOrEqual(3);
    // 靠负 top 探出 section 上沿 = 被 overflow-hidden 裁在导航条下沿上，半个脚印压着一条边
    paws.forEach((s) => expect(s.getAttribute("class")).not.toMatch(/(^|\s)-top-/));
    // 整层装饰用 --hero-band 收顶，位置再怎么调也漏不进相邻带
    expect(paws[0].parentElement.getAttribute("style")).toMatch(/mask-image/);
  });

  it("首页时间线：节点按日期升序，Goto 三态（站内页 / 外链 / 置灰）", () => {
    at("/");
    const dates = q("main [data-tl-date]").map((e) => e.getAttribute("data-tl-date"));
    expect(dates).toEqual([...PROJECTS.map((p) => p.date)].sort());
    expect(q("main [data-tl-row]").length).toBe(PROJECTS.length);
    expect(q("main [data-goto]").length).toBe(PROJECTS.length);

    // 标题永远是纯 h3，不带链接
    const titles = q("main [data-tl-row] h3");
    expect(titles.length).toBe(PROJECTS.length);
    titles.forEach((h) => expect(h.querySelector("a")).toBe(null));

    const hasPage = PROJECTS.filter((x) => x.page);
    const hasRepo = PROJECTS.filter((x) => !x.page && x.repo && x.repo !== "#");
    const neither = PROJECTS.filter((x) => !x.page && (!x.repo || x.repo === "#"));

    // 有详情页 → 指向详情页（同域名是站内路由，已拆独立域名的就是绝对地址）
    hasPage.forEach((x) =>
      expect(!!document.querySelector(`main a[data-goto][href="${x.page}"]`)).toBe(
        true,
      ),
    );
    // 只有仓库 → 外链新标签
    expect(q("main a[data-goto][target]").length).toBe(hasRepo.length);
    // 两者都没有 → 置灰，且不能还是可点的 <a>
    const off = q('main [data-goto][aria-disabled="true"]');
    expect(off.length).toBe(neither.length);
    off.forEach((e) => expect(e.tagName).toBe("SPAN"));
    expect(document.querySelector("section[aria-labelledby='releases-title']")).toBeTruthy();
  });

  it("projects.js 每条都有合法 date（时间线节点读它）", () => {
    expect(PROJECTS.every((p) => /^\d{4}-(0[1-9]|1[0-2])$/.test(p.date))).toBe(true);
  });

  it("导航条：产品线下拉触发器 + 联系链接 + 社交/邮件/站点图标", () => {
    at("/");
    expect(
      document.querySelector('header [aria-controls="mega-panel"]'),
    ).toBeTruthy();
    expect(document.querySelector('header nav a[href="/about"]')).toBeTruthy();
    // 社交 n 个 + 邮件 1 个 + 站点切换 1 个
    expect(q("header .icon-btn").length).toBe(SITE.social.length + 2);
  });

  it("产品线面板：hover 展开，列数跟着能解析的产品线走，宽限期后收起", async () => {
    at("/");
    const panel = document.getElementById("mega-panel");
    const toggle = document.querySelector('header [aria-controls="mega-panel"]');

    expect(panel.classList.contains("is-open")).toBe(false);
    // 收起/展开只靠类名切换（进出的动画在 .mega-panel 上）：不能残留行内样式，
    // 行内 opacity/transform/visibility 会盖掉关闭态，面板就再也收不回去
    expect(panel.getAttribute("style")).toBe(null);
    expect(toggle.textContent).toBe(copy("en", "nav.products")); // 箭头已去掉，按钮里只剩文案

    fireEvent.mouseEnter(toggle);
    expect(panel.classList.contains("is-open")).toBe(true);
    expect(panel.getAttribute("aria-hidden")).toBe("false");
    // 面板是 flex：每条产品线 + 旗舰卡片都必须是布局容器的直接子元素（不能多层 wrapper）
    const layout = document.querySelector("#mega-panel > div");
    const items = q("#mega-panel .mega-item");
    const resolvable = NAV.filter((l) =>
      l.slugs.some((s) => PROJECTS.some((p) => String(p.slug).toLowerCase() === String(s).toLowerCase())),
    );
    const aside = document.querySelector("#mega-panel aside");
    expect(items.length).toBe(resolvable.length + (aside ? 1 : 0));
    expect(items.every((el) => el.parentElement === layout)).toBe(true);
    // 解析不到任何项目的产品线不该留一列光秃秃的标题
    q("#mega-panel ul").forEach((ul) =>
      expect(ul.querySelectorAll("li").length).toBeGreaterThan(0),
    );

    fireEvent.click(toggle); // 已展开时再点不该闪关
    expect(panel.classList.contains("is-open")).toBe(true);

    fireEvent.mouseLeave(toggle); // 离开触发器有宽限期
    expect(panel.classList.contains("is-open")).toBe(true);
    fireEvent.mouseEnter(panel); // 手挪进面板 → 取消收起
    await sleep(240);
    expect(panel.classList.contains("is-open")).toBe(true);

    fireEvent.mouseLeave(panel);
    await waitFor(() => expect(panel.classList.contains("is-open")).toBe(false));
    expect(panel.getAttribute("style")).toBe(null);
  });

  it("旗舰位工作室橱窗：陈列柜一页一件展品，页码由数据算出", () => {
    at("/");
    fireEvent.mouseEnter(
      document.querySelector('header [aria-controls="mega-panel"]'),
    );
    const box = document.querySelector("#mega-panel [data-showcase]");
    expect(box).toBeTruthy();
    expect(box.getAttribute("aria-label")).toBe(copy("en", "showcase.window"));
    // beforeAll 把 matchMedia 打成 matches:true → 不自动翻页，只有第一件展品在柜子里
    expect(q(".showcase-page", box).length).toBe(1);
    const page = box.querySelector(".showcase-page");
    expect(page.textContent).toContain(pick("en", PROJECTS[0].name));
    // 柜面用项目描述（不是 tagline），靠 line-clamp 两行截断
    expect(page.textContent).toContain(pick("en", PROJECTS[0].desc));
    expect(page.querySelector(".line-clamp-2")).toBeTruthy();
    expect(box.textContent).toContain(`1/${PROJECTS.length}`);
    expect(box.querySelector("a, button")).toBe(null); // 橱窗不是交互件
  });

  it("Esc 立刻收起大菜单；点击面板外部也收起（触屏兜底）", () => {
    at("/");
    const panel = document.getElementById("mega-panel");
    fireEvent.mouseEnter(document.querySelector('header [aria-controls="mega-panel"]'));
    expect(panel.classList.contains("is-open")).toBe(true);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(panel.classList.contains("is-open")).toBe(false);

    fireEvent.mouseEnter(document.querySelector('header [aria-controls="mega-panel"]'));
    fireEvent.pointerDown(document.body);
    expect(panel.classList.contains("is-open")).toBe(false);
  });

  it("语言切换：点了就地换文案并记住，URL 不动", () => {
    at("/");
    fireEvent.mouseEnter(document.querySelector('header [aria-haspopup="true"]'));
    const items = q('header [role="menuitem"]');
    // 语言不进 URL，所以菜单项是按钮不是链接
    expect(items.map((b) => b.tagName)).toEqual(LANGS.map(() => "BUTTON"));
    fireEvent.click(items.find((b) => b.textContent.includes("繁體中文")));
    expect(document.documentElement.lang).toBe("zh-Hant");
    expect(document.getElementById("hero-title")?.textContent).toBe(
      copy("zh-Hant", "hero.title"),
    );
    expect(readStoredLang()).toBe("zh-Hant"); // 选择已写回浏览器
    expect(document.querySelector("header .lang-panel").classList.contains("is-open")).toBe(false);
    expect(window.location.pathname).toBe("/"); // 没有发生任何跳转
  });

  it("语言菜单：hover 展开、点击不会把它关掉、挪向菜单有宽限期", async () => {
    at("/");
    const btn = document.querySelector('header [aria-haspopup="true"]');
    const span = btn.parentElement;
    const wrap = document.querySelector("header .lang-panel");
    const card = wrap.querySelector('[role="menu"]');

    expect(wrap.classList.contains("is-open")).toBe(false);
    expect(btn.textContent).toBe(""); // ▾ 已去掉，只剩图标

    fireEvent.mouseEnter(btn);
    expect(wrap.classList.contains("is-open")).toBe(true);
    expect(q('[role="menuitem"]', card).length).toBe(LANGS.length);
    // 外壳紧贴 trigger（缝隙由 pt-2 垫成热区），否则鼠标一挪就触发外层 mouseleave
    expect(wrap.classList.contains("top-full")).toBe(true);

    fireEvent.click(btn); // hover 已经展开，再点不能反过来关掉它
    expect(wrap.classList.contains("is-open")).toBe(true);

    fireEvent.mouseLeave(span);
    expect(wrap.classList.contains("is-open")).toBe(true); // 宽限期内还在
    fireEvent.mouseEnter(span); // 手进了菜单 → 取消收起
    await sleep(240);
    expect(wrap.classList.contains("is-open")).toBe(true);

    fireEvent.mouseLeave(span);
    await waitFor(() => expect(wrap.classList.contains("is-open")).toBe(false));
  });

  it("/hearai 的外壳跟着主题走：导航条和页脚都包在 .theme-hearai 里", () => {
    at("/hearai");
    const root = document.querySelector(".theme-hearai");
    expect(root).toBeTruthy();
    expect(root.contains(document.querySelector("header"))).toBe(true);
    expect(root.contains(document.querySelector("footer"))).toBe(true);
  });

  it("大菜单面板自带前景色（浅色表面不能继承外壳前景，否则橙底页面上白底白字）", () => {
    at("/hearai");
    const panel = document.getElementById("mega-panel");
    expect(panel.className).toContain("bg-[var(--shell-panel)]");
    expect(panel.className).toContain("text-[var(--shell-on-panel)]");
    const showcase = document.querySelector("#mega-panel [data-showcase]");
    expect(showcase.className).toContain("text-[var(--shell-on-panel)]");
    // 橱窗里凹进去的那块"屏幕"用 recess 底色
    expect(showcase.querySelector(".bg-\\[var\\(--shell-recess\\)\\]")).toBeTruthy();
  });

  it("/byc：蓝黑主题接管外壳，四步玩法 + 四条规则 + 榜单", () => {
    at("/byc");
    const root = document.querySelector(".theme-byc");
    expect(root).toBeTruthy();
    expect(root.contains(document.querySelector("header"))).toBe(true);
    expect(root.contains(document.querySelector("footer"))).toBe(true);
    expect(document.getElementById("byc-title")?.textContent).toBe(
      copy("en", "byc.title"),
    );
    // 页眉/榜单标题也必须在词典里（缺键时 t() 会把键名直接印到屏幕上）
    // 页面上的句子都必须来自词典：缺键时 t() 会把键名印出来，这条能兜住
    expect(main()?.textContent).toContain(copy("en", "byc.lead"));
    expect(main()?.textContent).toContain(copy("en", "byc.statsNote"));
    expect(main()?.textContent).not.toMatch(/byc\.[a-z]/);
    expect(q("main [data-byc-step]").length).toBe(4);
    expect(q("main [data-byc-rule]").length).toBe(4);
    // 实时统计：三个大盘数字 + 两面榜单各三项
    expect(q("main [data-byc-stat]").length).toBe(3);
    expect(q("main [data-byc-board]").length).toBe(4); // 旗 / 玩家 / 热度 / 价值
    expect(q("main [data-byc-flag]").length).toBe(3);
    expect(q("main [data-byc-player]").length).toBe(3);
    expect(q("main [data-byc-hot]").length).toBe(3);
    expect(q("main [data-byc-value]").length).toBe(3);
    expect(main()?.textContent).toContain(copy("en", "byc.boardHotTitle"));
    expect(main()?.textContent).toContain(copy("en", "byc.boardValueTitle"));
    expect(main()?.textContent).toContain(copy("en", "byc.statsTitle"));
    // 不再介绍怎么开发
    expect(main()?.textContent).not.toMatch(/NestJS|Prisma|MapLibre|PMTiles/);
    // 深色页不该混进主站贴纸件
    expect(q("main .sticker").length).toBe(0);
    expect(main()?.querySelector("[data-showcase], [data-phone]")).toBe(null);
    expect(document.querySelector('link[rel="canonical"]').getAttribute("href")).toBe(
      `${SITE.base}/byc`,
    );
  });

  it("/byc 深色主题下，导航与橱窗不允许写死白底（否则近白文字看不见）", () => {
    at("/byc");
    fireEvent.mouseEnter(
      document.querySelector('header [aria-controls="mega-panel"]'),
    );
    const header = document.querySelector("header");
    const box = document.querySelector("#mega-panel [data-showcase]");
    expect(box).toBeTruthy();
    // 外壳区域内（含抽屉/浮层）不该出现字面 bg-white，必须走 --shell-card
    const offenders = [header, ...q("#mega-panel *")].filter((el) =>
      el.classList.contains("bg-white"),
    );
    expect(offenders.length).toBe(0);
    expect(box.className).toContain("bg-[var(--shell-card)]");
    expect(box.className).toContain("text-[var(--shell-on-panel)]");
    // 语言菜单的可见卡片（外壳本身不上色，只管定位与动画）
    expect(
      document.querySelector("header .lang-panel [role=\"menu\"]").className,
    ).toContain("bg-[var(--shell-card)]");
  });

  it("产品线：有详情页的项目指向详情页，其它仍然开 GitHub", () => {
    at("/");
    fireEvent.mouseEnter(
      document.querySelector('header [aria-controls="mega-panel"]'),
    );
    const withPage = PROJECTS.filter((x) => x.page);
    expect(withPage.length).toBeGreaterThan(0);
    withPage.forEach((x) =>
      expect(!!document.querySelector(`#mega-panel ul a[href="${x.page}"]`)).toBe(true),
    );
    const hearaiLink = document.querySelector(
      `#mega-panel ul a[href="${"/hearai"}"]`,
    );
    expect(hearaiLink).toBeTruthy();
    expect(hearaiLink.getAttribute("target")).toBe(null); // 留在站内，不开新标签
    expect(
      document.querySelector('#mega-panel ul a[target="_blank"][href$="hear-ai-flutter"]'),
    ).toBe(null);
    // 没有 page 字段的产品线条目依旧直连仓库
    expect(q('#mega-panel ul a[target="_blank"]').length).toBeGreaterThan(0);
  });

  it("主站页面不套应用主题：导航条仍是工作室的黄色外壳", () => {
    at("/");
    expect(document.querySelector(".theme-hearai")).toBe(null);
    expect(
      document.querySelector("header").classList.contains("bg-[var(--shell-bg)]"),
    ).toBe(true); // 颜色统一走外壳令牌，没有写死的 bg-brand
    expect(document.querySelector("header").classList.contains("bg-brand")).toBe(false);
  });

  it("/works 已废除：走 404，并且 404 页撑满一屏", () => {
    at("/works");
    expect(main()?.textContent).toContain(copy("en", "misc.nfTitle"));
    // 只有一层 main（NotFound 内层是 section，不能嵌套 main）
    expect(q("main").length).toBe(1);
    expect(q("main main").length).toBe(0);
    expect(!!document.querySelector("#nf-title")).toBe(true);
  });

  it("/about：区块都能指到自己的标题，原则卡数量跟词典一致", () => {
    at("/about");
    // 不写死区块名单（增删区块不该让测试变红），只检查每个 section 的 aria-labelledby 都真有其人
    const sections = q("main section[aria-labelledby]");
    expect(sections.length).toBeGreaterThanOrEqual(3);
    sections.forEach((s) =>
      expect(!!document.getElementById(s.getAttribute("aria-labelledby"))).toBe(true),
    );
    const nP = Object.keys(DICT.en.about).filter((k) => /^p\d$/.test(k)).length;
    expect(q('section[aria-labelledby="principles-title"] > div > div').length).toBe(nP);
  });

  it("/hearai：带自己的主题色，四张功能卡 + 获取清单与词典一致", () => {
    at("/hearai");
    const p = PROJECTS.find((x) => x.slug === "hearai");
    const root = document.querySelector(".theme-hearai");
    expect(root).toBeTruthy();
    expect(document.getElementById("hearai-title")?.textContent).toBe(
      copy("en", "hearai.title"),
    );
    // 页面颜色全走变量，不出现主站贴纸件
    expect(q("main .sticker").length).toBe(0);
    expect(q("main .btn").length).toBe(0);
    expect(main()?.querySelector("[data-phone], [data-showcase]")).toBe(null);
    // 结构：核心功能 4 卡 / 获取 5 行 / 收尾标题
    expect(q('section[aria-labelledby="hearai-feat-title"] h3').length).toBe(4);
    // 获取入口数量跟着词典键数走（排除同前缀的 getTitle/getSub），增删渠道不用改测试
    const getKeys = Object.keys(DICT.en.hearai).filter(
      (k) => /^get[A-Z]/.test(k) && !["getTitle", "getSub"].includes(k),
    );
    expect(getKeys.length).toBeGreaterThan(0);
    expect(q("#hearai-get li a").length).toBe(getKeys.length);
    expect(!!document.getElementById("hearai-end-title")).toBe(true);
    expect(main()?.textContent).toContain(pick("en", p.tagline));
    expect(document.querySelector('link[rel="canonical"]').getAttribute("href")).toBe(
      `${SITE.base}/hearai`,
    );
  });

  it("未知路由渲染 404，并给出回首页入口", () => {
    at("/nope");
    expect(main()?.querySelector("h1")?.textContent).toBe(copy("en", "misc.nfTitle"));
    expect(main()?.querySelector("a.btn")).toBeTruthy();
  });

  it("页脚底部：只剩法务链接（英文站不含备案号），社交与备案号都不出现", () => {
    at("/");
    const f = document.getElementById("contact");
    expect(f).toBeTruthy();
    const legal = SITE.footerLinks.filter((l) => !l.zhOnly);
    const links = q("a", f);
    expect(links.length).toBe(legal.length);
    legal.forEach((l, n) => {
      expect(links[n].getAttribute("href")).toBe(l.url);
      expect(links[n].textContent).toBe(copy("en", `footer.${l.key}`));
    });
    expect(q("button", f).length).toBe(0);
    // 社交链接不再出现在页脚（只在导航条）
    expect(
      q("a[href]", f).filter((a) =>
        SITE.social.some((s) => a.getAttribute("href") === s.url),
      ).length,
    ).toBe(0);
    expect(links.map((a) => a.textContent).join("|")).not.toContain(
      SITE.footerLinks.find((l) => l.key === "icp").text,
    );
  });
});

describe("简体中文（浏览器语言 / 记住的选择）", () => {
  it("浏览器语言是 zh-CN：首屏简体，canonical 里没有任何语言痕迹", () => {
    browserLangs("zh-CN", "en-US");
    at("/");
    expect(document.documentElement.lang).toBe("zh-CN");
    expect(document.getElementById("hero-title")?.textContent).toBe(
      copy("zh", "hero.title"),
    );
    const href = document.querySelector('link[rel="canonical"]').getAttribute("href");
    expect(href).toBe(`${SITE.base}/`);
    expect(href).not.toMatch(/\/zh(-hant)?(\/|$)/); // 域名里的 zhuzhu 不算，只看路径段
  });

  it("简体首屏：站内链接不再带语言前缀，语言菜单列出全部语言", () => {
    remember("zh");
    at("/about");
    expect(document.querySelector('header a[href="/"]')).toBeTruthy();
    expect(document.querySelector('header nav a[href="/about"]')).toBeTruthy();
    const items = q('header [role="menuitem"]');
    expect(items.length).toBe(LANGS.length);
    expect(items.map((b) => b.getAttribute("lang"))).toEqual(LANGS.map((l) => l.html));
    expect(
      items.find((b) => b.textContent.includes("简体中文")).getAttribute("aria-current"),
    ).toBe("true");
  });

  it("zh + /hearai：中文文案，canonical 归 HearAI 自己的域名", () => {
    remember("zh");
    at("/hearai");
    expect(document.documentElement.lang).toBe("zh-CN");
    expect(document.getElementById("hearai-title")?.textContent).toBe(
      copy("zh", "hearai.title"),
    );
    expect(
      document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
    ).toBe(`${SITE.base}/hearai`);
  });

  it("zh + /byc：中文文案 + 主题，canonical 归 BYC 自己的域名", () => {
    remember("zh");
    at("/byc");
    expect(document.documentElement.lang).toBe("zh-CN");
    expect(document.getElementById("byc-title")?.textContent).toBe(
      copy("zh", "byc.title"),
    );
    expect(document.querySelector(".theme-byc")).toBeTruthy();
    // 单边删键时中文页也会把键名印出来，这里也守一遍
    expect(main()?.textContent).not.toMatch(/byc\.[a-z]/);
    expect(main()?.textContent).toContain(copy("zh", "byc.boardHotTitle"));
    expect(main()?.textContent).toContain(copy("zh", "byc.boardValueTitle"));
    expect(
      document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
    ).toBe(`${SITE.base}/byc`);
  });

  it("老的 /zh/byc 前缀同路径剥掉，不掉进 404", async () => {
    at("/zh/byc");
    await waitFor(() => expect(document.getElementById("byc-title")).toBeTruthy());
  });

  it("老的 /zh-hant 根路径同样并回首页", async () => {
    at("/zh-hant");
    await waitFor(() => expect(document.getElementById("hero-title")).toBeTruthy());
  });

  it("简中页脚比英文站多一条备案号", () => {
    remember("zh");
    at("/");
    const f = document.getElementById("contact");
    const icp = SITE.footerLinks.find((l) => l.key === "icp");
    expect(q("a", f).length).toBe(SITE.footerLinks.length); // 中文站连备案号一起出现
    expect(q("a", f).map((a) => a.textContent)).toContain(icp.text);
    // 备案号是数据不是文案：不进词典，链接同样是占位 #
    const link = q("a", f).find((a) => a.textContent === icp.text);
    expect(link.getAttribute("href")).toBe(icp.url);
  });
});

describe("繁體中文（浏览器语言 / 记住的选择）", () => {
  it("zh-TW 首屏：html lang=zh-Hant，文案取自繁中词典，没有 hreflang", () => {
    browserLangs("zh-TW", "zh-Hant");
    at("/");
    expect(document.documentElement.lang).toBe("zh-Hant");
    expect(document.getElementById("hero-title")?.textContent).toBe(
      copy("zh-Hant", "hero.title"),
    );
    expect(main()?.textContent).not.toMatch(/byc\.[a-z]/);
    expect(
      document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
    ).toBe(`${SITE.base}/`);
    // 语言不再分 URL，hreflang 那一组必须消失
    expect(q('link[rel="alternate"]').length).toBe(0);
    expect(q('meta[property="og:url"]').length).toBe(1);
  });

  it("繁中首屏：产品线名称读 zhHant 字段，备案号只出现在简中", () => {
    remember("zh-Hant");
    at("/");
    fireEvent.mouseEnter(
      document.querySelector('header [aria-controls="mega-panel"]'),
    );
    const panel = document.getElementById("mega-panel");
    const resolvable = NAV.filter((l) =>
      l.slugs.some((s) =>
        PROJECTS.some((x) => String(x.slug).toLowerCase() === String(s).toLowerCase()),
      ),
    );
    expect(resolvable.length).toBeGreaterThan(0);
    resolvable.forEach((l) => expect(panel.textContent).toContain(l.name.zhHant));
    // 备案号是大陆 ICP，繁中站不该出现
    const icp = SITE.footerLinks.find((l) => l.key === "icp");
    expect(q("#contact a").map((a) => a.textContent)).not.toContain(icp.text);
  });

  it("zh-Hant + /byc：应用页 + 主题一起生效", () => {
    remember("zh-Hant");
    at("/byc");
    expect(document.querySelector(".theme-byc")).toBeTruthy();
    expect(document.getElementById("byc-title")?.textContent).toBe(
      copy("zh-Hant", "byc.title"),
    );
    expect(
      document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
    ).toBe(`${SITE.base}/byc`);
  });
});

describe("语言判定与记忆（不渲染，纯函数）", () => {
  it("浏览器语言 → 站点语言：zh 按文字体系分流，认不出的落到英文", () => {
    expect(langFromNavigator(["en-US", "en"])).toBe("en");
    expect(langFromNavigator(["zh-CN"])).toBe("zh");
    expect(langFromNavigator(["zh"])).toBe("zh");
    expect(langFromNavigator(["zh-TW", "zh-Hant-TW"])).toBe("zh-Hant");
    expect(langFromNavigator(["zh-Hant", "zh-CN"])).toBe("zh-Hant");
    expect(langFromNavigator(["zh_HK"])).toBe("zh-Hant"); // 下划线写法同样认
    expect(langFromNavigator(["ja-JP", "en"])).toBe("en"); // 第一个认不出，顺延到下一个
    expect(langFromNavigator(["fr-FR"])).toBe("en"); // 全程认不出 → 默认英文
    expect(langFromNavigator([])).toBe("en");
  });

  it("判不出浏览器语言就默认英文", () => {
    browserLangs();
    expect(detectLang()).toBe("en");
  });

  it("记住的选择优先于浏览器语言，并写回 cookie + localStorage", () => {
    browserLangs("en-US");
    remember("zh-Hant");
    expect(detectLang()).toBe("zh-Hant");
    storeLang("zh");
    expect(document.cookie).toMatch(/zz\.lang=zh/);
    expect(localStorage.getItem(SITE.storageKey)).toBe("zh");
    expect(detectLang()).toBe("zh");
  });

  it("词典里没有的语言代码不被采纳（cookie 被人手改也不炸）", () => {
    localStorage.setItem(SITE.storageKey, "de");
    expect(readStoredLang()).toBe(null);
    expect(detectLang(["de-DE"])).toBe("en");
  });
});

describe("词典", () => {
  it("三份词典键树一致（以 zh 为基准，缺键/多键都会红）", () => {
    const base = leaves(DICT.zh).sort();
    expect(leaves(DICT["zh-Hant"]).sort()).toEqual(base);
    expect(leaves(DICT.en).sort()).toEqual(base);
  });
});
