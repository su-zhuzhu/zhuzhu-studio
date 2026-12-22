import { animate, stagger } from "motion";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import NAV from "../data/nav";
import PROJECTS from "../data/projects";
import SITE from "../data/site";
import { LANGS, useLang, useSetLang } from "../hooks/useLang";
import { pick, reducedMotion, t } from "../lib/i18n";
import { Icon } from "./icons";

function ProjLink({ p, className, children }) {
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

const slugEntry = (s) =>
  typeof s === "string"
    ? { slug: s, tag: null }
    : { slug: s?.slug, tag: s?.tag ? String(s.tag).toLowerCase() : null };

const TAG_CLS = {
  new: "bg-brand text-ink",
  hot: "bg-pinky text-ink",
};

function NavTag({ tag, lang }) {
  const cls = TAG_CLS[tag];
  if (!cls) return null;
  return (
    <span
      data-tag={tag}
      className={`inline-block shrink-0 rounded-full px-1.5 py-px text-[.6rem] font-extrabold uppercase leading-none tracking-wide ${cls}`}
    >
      {t(lang, tag === "new" ? "nav.tagNew" : "nav.tagHot")}
    </span>
  );
}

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

  useEffect(() => {
    const el = panelRef.current;
    if (!el || !mega || reducedMotion()) return;
    animate(
      el.querySelectorAll(".mega-item"),
      { opacity: [0, 1], y: [14, 0] },
      { type: "spring", stiffness: 380, damping: 26, delay: stagger(0.045) },
    );
  }, [mega]);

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

  const linkCls =
    "inline-flex h-[30px] items-center gap-1 rounded-full border-2 border-transparent px-3 text-[.85rem] font-semibold leading-none hover:bg-[var(--shell-hover)] hover:border-[var(--shell-hover-border)] hover:no-underline";

  const lines = NAV.map((line) => {
    const items = [];
    for (const s of line.slugs) {
      const { slug, tag } = slugEntry(s);
      if (!slug) continue;
      const p = bySlug(slug);
      if (p && !items.some((x) => x.slug === p.slug)) items.push({ ...p, tag });
    }
    return { ...line, items };
  }).filter((l) => l.items.length > 0);

  const megaCols = () =>
    lines.map((line) => (
      <div key={line.key} className="mega-item min-w-0">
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
                p={p}
                className="block rounded-[10px] border-2 border-transparent px-2.5 py-2 no-underline hover:bg-[var(--shell-soft)] hover:border-[var(--shell-edge)] hover:no-underline"
              >
                <strong className="flex items-center gap-1.5 text-[.92rem] text-[var(--shell-on-panel)]">
                  <NavTag tag={p.tag} lang={lang} />
                  <span className="truncate">{pick(lang, p.name)}</span>
                </strong>
                <span
                  className="block truncate text-[.78rem] opacity-72"
                  title={pick(lang, p.tagline)}
                >
                  {pick(lang, p.tagline)}
                </span>
              </ProjLink>
            </li>
          ))}
        </ul>
      </div>
    ));

  const socials = SITE.social.filter((s) => !s.langs || s.langs.includes(lang));

  const socialRow = (
    <span className="inline-flex items-center gap-0.5">
      {socials.map((s) => (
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
    </span>
  );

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
              openMega();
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
        <div className="container-zz grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] items-stretch gap-x-10 gap-y-6 py-7">
          {megaCols()}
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
                      p={p}
                      className="block rounded-[10px] px-2.5 py-2 text-[var(--shell-on-panel)] no-underline hover:bg-[var(--shell-soft)]"
                    >
                      <strong className="flex items-center gap-1.5 text-[.9rem] text-[var(--shell-on-panel)]">
                        <span>{pick(lang, p.name)}</span>
                        <NavTag tag={p.tag} lang={lang} />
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
