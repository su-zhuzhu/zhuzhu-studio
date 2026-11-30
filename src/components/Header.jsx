import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { animate, stagger } from "motion";
import { useLang, useSetLang, LANGS, htmlLang } from "../hooks/useLang";
import { t, pick, reducedMotion } from "../lib/i18n";
import NAV from "../data/nav";
import PROJECTS from "../data/projects";
import SITE from "../data/site";
import { Icon } from "./icons";
import Showcase from "./Showcase";

/* slug 匹配忽略大小写：nav.js 写的是 'hearai'，projects.js 里可能写成 'HearAI'。
   不做归一化时这条产品线会安静地少一项、旗舰位直接空掉，而且没有任何报错。
   （nav.js 的内容没动，这里只是让它引用的 slug 不再因为大小写漂移而失效） */
/* 产品线/抽屉里的项目条目：有本站详情页（projects.js 的 page）就走内部路由，
   并且不带 target=_blank —— 点了留在站内；没有 page 的才直接开 GitHub。 */
function ProjLink({ lang, p, className, children }) {
  if (p.page)
    return (
      <Link to={p.page} className={className}>
        {children}
      </Link>
    );
  return (
    <a
      href={p.repo || "#"}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}

const bySlug = (slug) => {
  const k = String(slug).toLowerCase();
  return PROJECTS.find((p) => String(p.slug).toLowerCase() === k);
};

export default function Header() {
  const lang = useLang();
  const setLang = useSetLang();
  const loc = useLocation();
  const [drawer, setDrawer] = useState(false);
  const [mega, setMega] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const panelRef = useRef(null);
  const headerRef = useRef(null);
  const closeTimer = useRef(null);
  const langTimer = useRef(null);

  /* hover 意图：面板不是按钮的子节点，鼠标从按钮挪到面板途中会先触发按钮的 mouseleave，
     所以收起要留一点宽限期；面板 mouseenter 时把这次收起取消掉 */
  const openMega = () => {
    clearTimeout(closeTimer.current);
    setMega(true);
  };
  const holdMega = () => clearTimeout(closeTimer.current);
  const dropMega = (delay = 140) => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMega(false), delay);
  };
  useEffect(
    () => () => {
      clearTimeout(closeTimer.current);
      clearTimeout(langTimer.current);
    },
    [],
  );

  useEffect(() => {
    setDrawer(false);
    setMega(false);
    clearTimeout(langTimer.current);
    setLangOpen(false);
  }, [loc.pathname]);

  /* 面板本体的进出交给 CSS（.mega-panel 双向过渡）；这里只给列内容做错峰入场。
     注意别往面板上写行内 opacity/transform/visibility——行内样式会盖掉关闭态，面板就收不回去 */
  useEffect(() => {
    const el = panelRef.current;
    if (!el || !mega || reducedMotion()) return;
    animate(
      el.querySelectorAll(".mega-item"),
      { opacity: [0, 1], y: [14, 0] },
      { type: "spring", stiffness: 380, damping: 26, delay: stagger(0.045) },
    );
  }, [mega]);

  /* 收起途径：离开导航条、Esc、点到导航条外面（触屏没有 hover，靠最后这条兜底） */
  useEffect(() => {
    const esc = (e) => {
      if (e.key === "Escape") {
        setMega(false);
        setLangOpen(false);
      }
    };
    const outside = (e) => {
      const h = headerRef.current;
      if (h && !h.contains(e.target)) {
        setMega(false);
        clearTimeout(langTimer.current);
        setLangOpen(false);
      }
    };
    document.addEventListener("keydown", esc);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", esc);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);

  /* 与条内图标按钮同高（30px），按钮和链接都用 inline-flex，避免一个是行盒一个是块盒导致的错位 */
  const linkCls =
    "inline-flex h-[30px] items-center gap-1 rounded-full border-2 border-transparent px-3 text-[.85rem] font-semibold leading-none hover:bg-[var(--shell-hover)] hover:border-[var(--shell-hover-border)] hover:no-underline";

  /* 产品线 → 已解析的项目。nav.js 里对不上 projects.js 的 slug 会被丢掉；
     整条线一个都不剩时连标题都不渲染，否则面板里会挂一列空标题，把宽度白白撑开 */
  const lines = NAV.map((line) => {
    const items = [];
    for (const s of line.slugs) {
      const p = bySlug(s);
      if (p && !items.some((x) => x.slug === p.slug)) items.push(p);
    }
    return { ...line, items };
  }).filter((l) => l.items.length > 0);

  /* 面板用 flex 而不是 grid-cols-[repeat(4,…)]：列数跟着实际产品线数量走，
     旗舰卡片永远贴在最右边，不会因为"预留了 5 栏却只有 3 栏内容"而空出一块 */
  const megaCols = () =>
    lines.map((line) => (
      <div key={line.key} className="mega-item min-w-0 flex-1 basis-[170px]">
        <div className="flex items-center gap-2 text-[1.02rem] font-extrabold text-[var(--shell-on-panel)]">
          <span aria-hidden="true" className="text-[1.3rem]">
            {line.icon}
          </span>
          {pick(lang, line.name)}
        </div>
        <ul className="m-0 p-0 list-none">
          {line.items.map((p) => (
            <li key={p.slug}>
              <ProjLink
                lang={lang}
                p={p}
                className="block rounded-[10px] border-2 border-transparent px-2.5 py-2 no-underline hover:bg-[var(--shell-soft)] hover:border-[var(--shell-edge)] hover:no-underline"
              >
                <strong className="block text-[.92rem] text-[var(--shell-on-panel)]">
                  {pick(lang, p.name)}
                </strong>
                <span className="block text-[.78rem] opacity-72">
                  {pick(lang, p.tagline)}
                </span>
              </ProjLink>
            </li>
          ))}
        </ul>
      </div>
    ));

  const socialRow = (
    <span className="inline-flex items-center gap-0.5">
      {SITE.social.map((s) => (
        <a
          key={s.key}
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          className="icon-btn"
          aria-label={t(lang, "social." + s.key)}
          title={t(lang, "social." + s.key)}
        >
          <Icon name={s.key} />
        </a>
      ))}
      <a
        href={SITE.email}
        className="icon-btn"
        aria-label={t(lang, "contact.emailCta")}
        title={t(lang, "contact.emailCta")}
      >
        <Icon name="email" />
      </a>
    </span>
  );

  /* 语言切换：hover 展开 + 一点宽限期。
     菜单外壳用 top-full + pt-2 把 trigger 和可见卡片之间的那道缝"垫平"——
     绝对定位的子元素不算父元素的热区，中间只要有一段谁都不属于的空隙，鼠标一挪进去就触发
     外层 span 的 mouseleave，菜单立刻收回（这就是之前点不到的原因）。
     点击只负责展开（hover 已经把 langOpen 置真，再 toggle 会当场关掉）。 */
  const openLang = () => {
    clearTimeout(langTimer.current);
    setLangOpen(true);
  };
  const closeLang = () => {
    clearTimeout(langTimer.current);
    langTimer.current = setTimeout(() => setLangOpen(false), 160);
  };

  const langMenu = (
    <span
      className="relative inline-flex"
      onMouseEnter={openLang}
      onMouseLeave={closeLang}
    >
      <button
        className="icon-btn"
        aria-haspopup="true"
        aria-expanded={langOpen}
        aria-label={t(lang, "nav.lang")}
        title={t(lang, "nav.lang")}
        onClick={(e) => {
          e.stopPropagation();
          openLang();
        }}
      >
        <Icon name="globe" />
      </button>
      <div
        aria-hidden={!langOpen}
        className={`lang-panel absolute right-0 top-full z-[60] pt-2 ${langOpen ? "is-open" : ""}`}
      >
        <div
          role="menu"
          aria-label="Languages"
          className="min-w-[148px] rounded-[18px] border-[3px] border-[var(--shell-edge)] bg-[var(--shell-card)] p-1.5 text-[var(--shell-on-panel)] shadow-[var(--shell-pop)]"
        >
          {LANGS.map((l) => {
            const current = l.code === lang;
            return (
              /* 语言不进 URL，所以这里不是链接而是按钮：点了就地换文案，
                 同时写回 cookie/localStorage，下次（含换到别的子域）沿用这个选择 */
              <button
                key={l.code}
                role="menuitem"
                lang={l.html}
                aria-current={current || undefined}
                onClick={(e) => {
                  e.stopPropagation();
                  setLang(l.code);
                  clearTimeout(langTimer.current);
                  setLangOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-2 rounded-[10px] border-0 bg-transparent px-2.5 py-1.5 text-left text-[.85rem] font-bold text-[var(--shell-on-panel)] ${current ? "bg-[var(--shell-active)] cursor-default" : "hover:bg-[var(--shell-soft)]"}`}
              >
                {l.label}
                {current && <span aria-hidden="true">✓</span>}
              </button>
            );
          })}
        </div>
      </div>
    </span>
  );

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 bg-[var(--shell-bg)] pt-[env(safe-area-inset-top)] text-[var(--shell-fg)]"
      onMouseLeave={() => dropMega(80)}
      onClick={() => setLangOpen(false)}
    >
      <nav
        className="nav-bar container-zz flex min-h-[var(--nav-bar)] items-center justify-between gap-3"
        aria-label="Main"
      >
        <Link
          to="/"
          className="flex items-center gap-2 text-[.95rem] leading-none font-extrabold no-underline hover:no-underline"
        >
          <img
            src="/logo.svg"
            alt=""
            width="24"
            height="24"
            className="brand-mark shrink-0 object-contain"
          />
          <span>
            ZHUZHU
            <em className="ml-1.5 whitespace-nowrap rounded-full border-2 border-[var(--shell-on-bg)] bg-[var(--shell-bg)] px-2 py-0 not-italic text-[.75rem] font-bold">
              Studio
            </em>
          </span>
        </Link>

        {/* 桌面导航 */}
        <div className="hidden items-center gap-1.5 md:flex">
          <button
            className={`${linkCls} border-2 ${mega ? "bg-[var(--shell-hover)] border-[var(--shell-hover-border)]" : ""}`}
            aria-expanded={mega}
            aria-controls="mega-panel"
            onMouseEnter={openMega}
            onMouseLeave={() => dropMega()}
            onClick={(e) => {
              e.stopPropagation();
              openMega(); // 触屏没有 hover，点一下也算展开；收起交给鼠标离开 / Esc / 点外部
            }}
          >
            <span>{t(lang, "nav.products")}</span>
          </button>
          <Link to="/about" className={linkCls}>
            {t(lang, "nav.contact")}
          </Link>
          <span className="mx-2" />
          {socialRow}
          {langMenu}
        </div>

        {/* 汉堡 */}
        <button
          className="relative flex h-[36px] w-[36px] flex-col items-center justify-center gap-[4px] rounded-full border-2 border-[var(--shell-on-bg)] bg-[var(--shell-card)] md:hidden before:absolute before:-inset-1.5 before:content-['']"
          aria-expanded={drawer}
          aria-controls="nav-drawer"
          aria-label={t(lang, "nav.menu")}
          onClick={() => setDrawer(!drawer)}
        >
          <span className="h-[3px] w-5 rounded bg-[var(--shell-on-panel)]" />
          <span className="h-[3px] w-5 rounded bg-[var(--shell-on-panel)]" />
          <span className="h-[3px] w-5 rounded bg-[var(--shell-on-panel)]" />
        </button>
      </nav>

      {/* 桌面大菜单面板 */}
      <div
        id="mega-panel"
        ref={panelRef}
        className={`mega-panel absolute left-0 right-0 top-full hidden border-b-[3px] border-[var(--shell-edge)] bg-[var(--shell-panel)] text-[var(--shell-on-panel)] shadow-[var(--shadow-soft)] md:block ${mega ? "is-open" : ""}`}
        aria-hidden={!mega}
        onMouseEnter={holdMega}
        onMouseLeave={() => dropMega()}
      >
        <div className="container-zz flex flex-wrap items-stretch gap-x-7 gap-y-5 py-7">
          {megaCols()}
          {/* 旗舰位换成工作室橱窗：常驻，不再依赖 bySlug 能否命中。
              aside 自己是 flex 容器 —— 面板 items-stretch 给它定高后，
              橱窗 flex-1 + 交叉轴默认 stretch 就能填满这一格（否则卡片只到内容高度，底下空一截） */}
          <aside className="mega-item flex min-w-0 flex-[1.15] basis-[220px]">
            <Showcase className="flex-1" />
          </aside>
        </div>
      </div>

      {/* 移动端抽屉 */}
      {drawer && (
        <div
          id="nav-drawer"
          className="absolute left-0 right-0 top-full flex max-h-[calc(100dvh-42px-env(safe-area-inset-top))] flex-col gap-2.5 overflow-y-auto overscroll-contain border-b-[3px] border-[var(--shell-edge)] bg-[var(--shell-bg)] p-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:hidden"
        >
          <Link
            to="/about"
            className="rounded-full border-2 border-[var(--shell-edge)] bg-[var(--shell-card)] py-2 text-center font-semibold text-[var(--shell-on-panel)] no-underline"
          >
            {t(lang, "nav.contact")}
          </Link>
          {lines.map((line) => (
            <details
              key={line.key}
              className="overflow-hidden rounded-[18px] border-[3px] border-[var(--shell-edge)] bg-[var(--shell-card)]"
            >
              <summary className="cursor-pointer list-none px-4 py-3 font-extrabold">
                <span aria-hidden="true">{line.icon}</span>{" "}
                {pick(lang, line.name)}
              </summary>
              <ul className="m-0 px-2.5 pb-2.5 pt-1.5 list-none">
                {line.items.map((p) => (
                  <li key={p.slug}>
                    <ProjLink
                      lang={lang}
                      p={p}
                      className="block rounded-[10px] px-2.5 py-2 text-[var(--shell-on-panel)] no-underline hover:bg-[var(--shell-soft)]"
                    >
                      <strong className="block text-[.9rem] text-[var(--shell-on-panel)]">
                        {pick(lang, p.name)}
                      </strong>
                      <span className="block text-[.78rem] opacity-70">
                        {pick(lang, p.tagline)}
                      </span>
                    </ProjLink>
                  </li>
                ))}
              </ul>
            </details>
          ))}
          <div className="flex justify-center pt-1">{socialRow}</div>
          <div className="flex justify-center">{langMenu}</div>
        </div>
      )}
    </header>
  );
}
