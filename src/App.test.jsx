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

const remember = (code) => localStorage.setItem(SITE.storageKey, code);
const browserLangs = (...list) =>
  Object.defineProperty(navigator, "languages", { value: list, configurable: true });
const socialsFor = (lang) =>
  SITE.social.filter((s) => !s.langs || s.langs.includes(lang));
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

  Element.prototype.scrollIntoView = () => {};
  window.scrollTo = () => {};
  // 测试一律不联网：默认让所有 fetch 失败，要数据就在用例里临时换掉
  globalThis.fetch = () => Promise.reject(new Error("test: 不发真实请求"));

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
  document.cookie = `${SITE.cookieKey}=; Path=/; Max-Age=0`;
  try {
    delete navigator.languages;
  } catch {
  }
  try {
    delete navigator.clipboard;
  } catch {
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
    expect(phone.style.transform).toContain("rotate");
    expect(phone.classList.contains("select-none")).toBe(true);
    expect(phone.textContent).toContain(copy("en", "hero.screen.live"));
    expect(q("a, button", phone).length).toBe(0);
    expect(document.querySelector('main img[src="/logo.svg"]')).toBe(null);
  });

  it("大海报爪印：收在导航条相邻带以下，紧贴导航条那一段只有纯色", () => {
    at("/");
    const paws = q('main use[href="#zz-paw"]').map((u) => u.closest("svg"));
    expect(paws.length).toBeGreaterThanOrEqual(3);
    paws.forEach((s) => expect(s.getAttribute("class")).not.toMatch(/(^|\s)-top-/));
    expect(paws[0].parentElement.getAttribute("style")).toMatch(/mask-image/);
  });

  it("首页卡片：两列等高网格、按日期倒序，Goto 三态（站内页 / 外链 / 置灰）", () => {
    at("/");
    const shown = PROJECTS.slice()
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 6);
    const cards = q("main [data-card]");
    expect(cards.map((e) => e.getAttribute("data-card"))).toEqual(
      shown.map((p) => p.slug),
    );
    expect(cards.length).toBe(shown.length);
    expect(cards.length).toBeLessThanOrEqual(6);
    expect(cards[0].parentElement.getAttribute("class")).toContain("md:grid-cols-2");
    cards.forEach((c) => expect(c.getAttribute("class")).not.toMatch(/span/));
    expect(q("main [data-goto]").length).toBe(shown.length);

    const titles = q("main [data-card] h3");
    expect(titles.length).toBe(shown.length);
    titles.forEach((h) => expect(h.querySelector("a")).toBe(null));
    expect(q("main [data-card] [data-star]").length).toBe(
      shown.filter((x) => x.featured).length,
    );

    const hasPage = shown.filter((x) => x.page);
    const hasRepo = shown.filter((x) => !x.page && x.repo && x.repo !== "#");
    const neither = shown.filter((x) => !x.page && (!x.repo || x.repo === "#"));

    hasPage.forEach((x) =>
      expect(!!document.querySelector(`main a[data-goto][href="${x.page}"]`)).toBe(
        true,
      ),
    );
    // 只有仓库 → 外链新标签
    expect(q("main a[data-goto][target]").length).toBe(hasRepo.length);
    const off = q('main [data-goto][aria-disabled="true"]');
    expect(off.length).toBe(neither.length);
    off.forEach((e) => expect(e.tagName).toBe("SPAN"));
    expect(document.querySelector("section[aria-labelledby='releases-title']")).toBeTruthy();
  });

  it("projects.js 每条都有合法 date（首页卡片排序读它）", () => {
    expect(PROJECTS.every((p) => /^\d{4}-(0[1-9]|1[0-2])$/.test(p.date))).toBe(true);
  });

  it("导航条：产品线下拉触发器 + 联系链接 + 社交/语言图标", () => {
    at("/");
    expect(
      document.querySelector('header [aria-controls="mega-panel"]'),
    ).toBeTruthy();
    expect(document.querySelector('header nav a[href="/about"]')).toBeTruthy();
    expect(q("header .icon-btn").length).toBe(socialsFor("en").length + 1);
    expect(socialsFor("en").map((s) => s.key)).toEqual(["tiktok", "x", "github"]);
    expect(q("header a.icon-btn").map((a) => a.getAttribute("href"))).toEqual(
      socialsFor("en").map((s) => s.url),
    );
  });

  it("产品线面板：hover 展开，列数跟着能解析的产品线走，宽限期后收起", async () => {
    at("/");
    const panel = document.getElementById("mega-panel");
    const toggle = document.querySelector('header [aria-controls="mega-panel"]');

    expect(panel.classList.contains("is-open")).toBe(false);
    expect(panel.getAttribute("style")).toBe(null);
    expect(toggle.textContent).toBe(copy("en", "nav.products"));

    fireEvent.mouseEnter(toggle);
    expect(panel.classList.contains("is-open")).toBe(true);
    expect(panel.getAttribute("aria-hidden")).toBe("false");
    const layout = document.querySelector("#mega-panel > div");
    const items = q("#mega-panel .mega-item");
    const resolvable = NAV.filter((l) =>
      l.slugs.some((s) => {
        const slug = typeof s === "string" ? s : s?.slug;
        return PROJECTS.some((p) => String(p.slug).toLowerCase() === String(slug).toLowerCase());
      }),
    );
    expect(items.length).toBe(resolvable.length);
    expect(items.every((el) => el.parentElement === layout)).toBe(true);
    q("#mega-panel ul").forEach((ul) =>
      expect(ul.querySelectorAll("li").length).toBeGreaterThan(0),
    );

    fireEvent.click(toggle);
    expect(panel.classList.contains("is-open")).toBe(true);

    fireEvent.mouseLeave(toggle);
    expect(panel.classList.contains("is-open")).toBe(true);
    fireEvent.mouseEnter(panel);
    await sleep(240);
    expect(panel.classList.contains("is-open")).toBe(true);

    fireEvent.mouseLeave(panel);
    await waitFor(() => expect(panel.classList.contains("is-open")).toBe(false));
    expect(panel.getAttribute("style")).toBe(null);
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
    expect(items.map((b) => b.tagName)).toEqual(LANGS.map(() => "BUTTON"));
    fireEvent.click(items.find((b) => b.textContent.includes("繁體中文")));
    expect(document.documentElement.lang).toBe("zh-Hant");
    expect(document.getElementById("hero-title")?.textContent).toBe(
      copy("zh-Hant", "hero.title"),
    );
    expect(readStoredLang()).toBe("zh-Hant");
    expect(document.querySelector("header .lang-panel").classList.contains("is-open")).toBe(false);
    expect(window.location.pathname).toBe("/");
  });

  it("语言菜单：hover 展开、点击不会把它关掉、挪向菜单有宽限期", async () => {
    at("/");
    const btn = document.querySelector('header [aria-haspopup="true"]');
    const span = btn.parentElement;
    const wrap = document.querySelector("header .lang-panel");
    const card = wrap.querySelector('[role="menu"]');

    expect(wrap.classList.contains("is-open")).toBe(false);
    expect(btn.textContent).toBe("");

    fireEvent.mouseEnter(btn);
    expect(wrap.classList.contains("is-open")).toBe(true);
    expect(q('[role="menuitem"]', card).length).toBe(LANGS.length);
    expect(wrap.classList.contains("top-full")).toBe(true);

    fireEvent.click(btn);
    expect(wrap.classList.contains("is-open")).toBe(true);

    fireEvent.mouseLeave(span);
    expect(wrap.classList.contains("is-open")).toBe(true);
    fireEvent.mouseEnter(span);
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
    q("#mega-panel .mega-item a strong").forEach((el) =>
      expect(el.className).toContain("text-[var(--shell-on-panel)]"),
    );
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
    expect(main()?.textContent).toContain(copy("en", "byc.lead"));
    expect(main()?.textContent).toContain(copy("en", "byc.statsNote"));
    expect(main()?.textContent).not.toMatch(/byc\.[a-z]/);
    expect(q("main [data-byc-step]").length).toBe(4);
    expect(q("main [data-byc-rule]").length).toBe(4);
    expect(q("main [data-byc-stat]").length).toBe(3);
    expect(q("main [data-byc-board]").length).toBe(4);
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
    expect(main()?.querySelector("[data-phone]")).toBe(null);
    expect(document.querySelector('link[rel="canonical"]').getAttribute("href")).toBe(
      `${SITE.base}/byc`,
    );
  });

  it("/byc 深色主题下，导航与浮层不允许写死白底（否则近白文字看不见）", () => {
    at("/byc");
    fireEvent.mouseEnter(
      document.querySelector('header [aria-controls="mega-panel"]'),
    );
    const header = document.querySelector("header");
    const panel = document.getElementById("mega-panel");
    const offenders = [header, panel, ...q("#mega-panel *")].filter((el) =>
      el.classList.contains("bg-white"),
    );
    expect(offenders.length).toBe(0);
    expect(panel.className).toContain("bg-[var(--shell-panel)]");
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
    expect(hearaiLink.getAttribute("target")).toBe(null);
    expect(
      document.querySelector('#mega-panel ul a[target="_blank"][href$="hear-ai-flutter"]'),
    ).toBe(null);
    expect(q('#mega-panel ul a[target="_blank"]').length).toBeGreaterThan(0);
  });

  it("主站页面不套应用主题：导航条仍是工作室的黄色外壳", () => {
    at("/");
    expect(document.querySelector(".theme-hearai")).toBe(null);
    expect(
      document.querySelector("header").classList.contains("bg-[var(--shell-bg)]"),
    ).toBe(true);
    expect(document.querySelector("header").classList.contains("bg-brand")).toBe(false);
  });

  it("/works 已废除：走 404，并且 404 页撑满一屏", () => {
    at("/works");
    expect(main()?.textContent).toContain(copy("en", "misc.nfTitle"));
    expect(q("main").length).toBe(1);
    expect(q("main main").length).toBe(0);
    expect(!!document.querySelector("#nf-title")).toBe(true);
  });

  it("/about：区块都能指到自己的标题，原则卡数量跟词典一致", () => {
    at("/about");
    const sections = q("main section[aria-labelledby]");
    expect(sections.length).toBeGreaterThanOrEqual(3);
    sections.forEach((s) =>
      expect(!!document.getElementById(s.getAttribute("aria-labelledby"))).toBe(true),
    );
    const nP = Object.keys(DICT.en.about).filter((k) => /^p\d$/.test(k)).length;
    expect(q('section[aria-labelledby="principles-title"] > div > div').length).toBe(nP);
  });

  it("/hearai：带自己的主题色，四张功能卡 + 获取清单 + 统计卡与词典一致", () => {
    at("/hearai");
    const p = PROJECTS.find((x) => x.slug === "hearai");
    const root = document.querySelector(".theme-hearai");
    expect(root).toBeTruthy();
    expect(document.getElementById("hearai-title")?.textContent).toBe(
      copy("en", "hearai.title"),
    );
    expect(q("main .sticker").length).toBe(0);
    expect(q("main .btn").length).toBe(0);
    expect(main()?.querySelector("[data-phone], [data-showcase]")).toBe(null);
    expect(q('section[aria-labelledby="hearai-feat-title"] h3').length).toBe(4);
    const getKeys = Object.keys(DICT.en.hearai).filter(
      (k) => /^get[A-Z]/.test(k) && !["getTitle", "getSub"].includes(k),
    );
    expect(getKeys.length).toBeGreaterThan(0);
    expect(q("#hearai-get li a").length).toBe(getKeys.length);
    // 清单来自 data/projects.js 的 downloads，链接必须是填好的真地址（没填时回落 repo）
    const lis = q("#hearai-get li");
    expect(lis.length).toBe(p.downloads.length);
    lis.forEach((li, i) => {
      const d = p.downloads[i];
      const href = li.querySelector("a").getAttribute("href");
      expect(href).toBe(d.url && d.url !== "#" ? d.url : p.repo);
      expect(href).toMatch(/^https?:\/\//);
      const btn = li.querySelector("button");
      if (!d.code) {
        expect(btn).toBe(null);
        return;
      }
      expect(btn.getAttribute("aria-label")).toBe(copy("en", "hearai.codeCopy"));
      expect(btn.textContent).toContain(copy("en", "hearai.codeLabel"));
      expect(btn.textContent).toContain(d.code);
    });
    const statKeys = ["statSentences", "statUpdated", "statLearned"];
    expect(q("#hearai-stats dt").map((d) => d.textContent)).toEqual(
      statKeys.map((k) => copy("en", `hearai.${k}`)),
    );
    expect(q("#hearai-stats dd").length).toBe(statKeys.length);
    // 统计卡在获取清单之前
    const ids = q("main section[id]").map((s) => s.id);
    expect(ids.indexOf("hearai-stats")).toBeLessThan(ids.indexOf("hearai-get"));
    expect(main()?.textContent).toContain(pick("en", p.tagline));
    expect(document.querySelector('link[rel="canonical"]').getAttribute("href")).toBe(
      `${SITE.base}/hearai`,
    );
  });

  it("实时数据：GET hearaiStatApi，code 0 才认，三格按 fmt 格式化", async () => {
    const real = globalThis.fetch;
    const urls = [];
    globalThis.fetch = (url) => {
      urls.push(String(url));
      return Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({
            code: 0,
            message: "success",
            data: {
              totalSentenceCount: 2993,
              sentenceUpdatedAt: 20251215,
              userSentenceTotalCount: 49,
            },
          }),
      });
    };
    at("/hearai");
    await waitFor(() =>
      expect(q("#hearai-stats dd").map((d) => d.textContent)).toEqual([
        "2,993",
        "2025-12-15",
        "49",
      ]),
    );
    expect(urls).toEqual([SITE.hearaiStatApi]);
    globalThis.fetch = real;
  });

  it("实时数据：code 非 0 / 请求失败都只留占位，三格和标签不许消失", async () => {
    const real = globalThis.fetch;
    globalThis.fetch = () =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ code: 500, message: "error", data: null }),
      });
    at("/hearai");
    await waitFor(() =>
      expect(q("#hearai-stats dd").map((d) => d.textContent)).toEqual([
        "—",
        "—",
        "—",
      ]),
    );
    expect(q("#hearai-stats dt").length).toBe(3);
    globalThis.fetch = real;
  });

  it("提取码一键复制：写进剪贴板并回显已复制", async () => {
    const p = PROJECTS.find((x) => x.slug === "hearai");
    const i = p.downloads.findIndex((d) => d.code);
    const written = [];
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: (v) => {
          written.push(v);
          return Promise.resolve();
        },
      },
    });
    at("/hearai");
    fireEvent.click(q("#hearai-get li")[i].querySelector("button"));
    await waitFor(() => expect(written).toEqual([p.downloads[i].code]));
    expect(q("#hearai-get li")[i].querySelector("button").textContent).toBe(
      copy("en", "hearai.codeCopied"),
    );
  });

  it("跨页锚点：首页「立即下载」落到 /hearai 后接着滚到下载区", async () => {
    const seen = [];
    Element.prototype.scrollIntoView = function () {
      seen.push(this.id);
    };
    at("/");
    fireEvent.click(document.querySelector('main a[href="/hearai#hearai-get"]'));
    await waitFor(() => expect(seen).toContain("hearai-get"));
    Element.prototype.scrollIntoView = () => {};
  });

  it("换页滚回顶部；URL 带 hash 时不抢锚点的活", () => {
    const calls = [];
    const real = window.scrollTo;
    window.scrollTo = (arg) => calls.push(arg);
    at("/");
    expect(calls.length).toBe(1);
    expect(calls[0]).toMatchObject({ top: 0, behavior: "instant" });

    fireEvent.click(document.querySelector('main a[href="/hearai#hearai-get"]'));
    expect(calls.length).toBe(1);

    fireEvent.click(document.querySelector('a[href="/about"]'));
    expect(calls.length).toBe(2);

    window.scrollTo = real;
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
    expect(
      q("a[href]", f).filter((a) =>
        SITE.social.some((s) => s.url !== "#" && a.getAttribute("href") === s.url),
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
    expect(href).not.toMatch(/\/zh(-hant)?(\/|$)/);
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
    expect(socialsFor("zh").map((s) => s.key)).toEqual([
      "bilibili",
      "xiaohongshu",
      "github",
    ]);
    expect(q("header a.icon-btn").map((a) => a.getAttribute("href"))).toEqual(
      socialsFor("zh").map((s) => s.url),
    );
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
    expect(q("a", f).length).toBe(SITE.footerLinks.length);
    expect(q("a", f).map((a) => a.textContent)).toContain(icp.text);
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
    expect(q('link[rel="alternate"]').length).toBe(0);
    expect(q('meta[property="og:url"]').length).toBe(1);
    expect(socialsFor("zh-Hant").map((s) => s.key)).toEqual([
      "tiktok",
      "x",
      "github",
    ]);
    expect(q("header a.icon-btn").map((a) => a.getAttribute("href"))).toEqual(
      socialsFor("zh-Hant").map((s) => s.url),
    );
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
    expect(langFromNavigator(["zh_HK"])).toBe("zh-Hant");
    expect(langFromNavigator(["ja-JP", "en"])).toBe("en");
    expect(langFromNavigator(["fr-FR"])).toBe("en");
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
