import { Link } from "react-router-dom";
import { useLang, pathFor } from "../hooks/useLang";
import { t, pick } from "../lib/i18n";
import PROJECTS from "../data/projects";
import SITE from "../data/site";
import Reveal from "../components/Reveal";

/* HearAI 产品页：沿用 hearai-website 自己的设计语言（M3 风格：橙色主色 + 灰底 +
 * 白色浮起卡 + 胶囊按钮），和工作室主站的贴纸风是两套。
 * 颜色全部走 .theme-hearai 的变量（index.css），换主题色只改那一块。
 * 文案取自 HearAI 官网的真实说法，产品事实（仓库地址 / 起始月份）读 projects.js。 */

const HERO_BARS = [
  10, 22, 14, 30, 18, 40, 24, 34, 16, 28, 44, 20, 36, 12, 26, 38, 22, 32, 14,
  42, 18, 28, 12,
];
const FEATURES = [1, 2, 3, 4];
const PLATFORMS = ["getAndroid", "getLanzou", "getBaidu"];

export default function HearAi() {
  const lang = useLang();
  const p = PROJECTS.find((x) => x.slug === "hearai");
  const repo = p?.repo && p.repo !== "#" ? p.repo : "#";

  const card =
    "rounded-[var(--ha-radius)] border border-[var(--ha-outline)] bg-[var(--ha-surface)] shadow-[var(--ha-elev)]";
  const pill =
    "inline-flex h-12 items-center rounded-full px-7 text-[.98rem] font-bold no-underline transition-transform duration-200 hover:-translate-y-[2px]";

  return (
    <div className="theme-hearai">
      {/* ---------- 主色横幅 ---------- */}
      <section
        className="relative overflow-hidden bg-[var(--ha-primary)] pb-16 pt-[clamp(44px,8svh,80px)] text-white"
        aria-labelledby="hearai-title"
      >
        <div className="relative z-10 mx-auto w-full max-w-[760px] px-6 text-center">
          <p className="m-0 font-mono text-[.8rem] uppercase tracking-[.24em] text-white/75">
            {t(lang, "hearai.eyebrow")}
          </p>
          <h1
            id="hearai-title"
            className="m-0 mt-4 text-[clamp(2.9rem,9vw,4.6rem)] font-extrabold leading-[1.02] tracking-[-.04em]"
          >
            {t(lang, "hearai.title")}
          </h1>
          <p className="mx-auto mt-5 max-w-[38ch] text-[clamp(1.02rem,2.6vw,1.22rem)] leading-[1.7] text-white/95">
            {t(lang, "hearai.lead")}
          </p>
          <p className="mt-8 mb-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
            <a
              href="#hearai-get"
              className={`${pill} bg-white text-[var(--ha-primary)] shadow-[0_10px_28px_rgb(0_0_0/.14)]`}
            >
              {t(lang, "hearai.ctaGet")}
            </a>
            <a
              href={repo}
              target="_blank"
              rel="noopener noreferrer"
              className={`${pill} border border-white/45 text-white hover:border-white`}
            >
              {t(lang, "hearai.ctaGithub")}
            </a>
          </p>
        </div>

        {/* 底部波形：给横幅一个自己的记忆点，也压住纯色的空 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 flex h-[74px] items-end justify-center gap-[5px] px-4"
        >
          {HERO_BARS.map((h, i) => (
            <span
              key={i}
              className="block w-[3px] rounded-t-full bg-white/25"
              style={{ height: `${h}px` }}
            />
          ))}
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1080px] px-6 pb-24">
        {/* ---------- 核心功能 ---------- */}
        <section className="pt-14" aria-labelledby="hearai-feat-title">
          <h2
            id="hearai-feat-title"
            className="m-0 text-center text-[clamp(1.6rem,4.4vw,2.15rem)] font-extrabold tracking-[-.02em] text-[var(--ha-primary)]"
          >
            {t(lang, "hearai.featTitle")}
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((n) => (
              <Reveal
                key={n}
                i={n - 1}
                className={`${card} group px-6 py-7 transition-[transform,box-shadow] duration-200 hover:-translate-y-[6px] hover:shadow-[var(--ha-elev-hi)]`}
              >
                <span
                  aria-hidden="true"
                  className="mb-5 block h-[6px] w-[54px] rounded-full bg-gradient-to-r from-[var(--ha-primary)] to-[var(--ha-primary-soft)]"
                />
                <h3 className="m-0 text-[1.06rem] font-bold tracking-[-.01em]">
                  {t(lang, `hearai.f${n}Title`)}
                </h3>
                <p className="m-0 mt-2.5 text-[.92rem] leading-[1.75] text-[var(--ha-on-variant)]">
                  {t(lang, `hearai.f${n}Desc`)}
                </p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------- 获取 ---------- */}
        <section
          id="hearai-get"
          className="mt-16 scroll-mt-[74px]"
          aria-labelledby="hearai-get-title"
        >
          <div
            className={`${card} grid gap-y-8 p-7 md:grid-cols-[1fr_1.05fr] md:gap-x-14 md:p-9`}
          >
            <div>
              <h2
                id="hearai-get-title"
                className="m-0 text-[clamp(1.4rem,3.6vw,1.85rem)] font-extrabold tracking-[-.02em] text-[var(--ha-primary)]"
              >
                {t(lang, "hearai.getTitle")}
              </h2>
              <p className="m-0 mt-3 max-w-[34ch] text-[.96rem] leading-[1.75] text-[var(--ha-on-variant)]">
                {t(lang, "hearai.getSub")}
              </p>
              <p className="mt-6 flex flex-wrap gap-2.5">
                <span className="inline-flex h-8 items-center rounded-full bg-[var(--ha-tertiary-container)] px-3.5 text-[.82rem] font-bold text-[var(--ha-tertiary)]">
                  {t(lang, "hearai.freeLabel")}
                </span>
                {p?.tagline && (
                  <span className="inline-flex h-8 items-center rounded-full bg-[var(--ha-primary-container)] px-3.5 text-[.82rem] font-bold text-[var(--ha-on-primary-container)]">
                    {pick(lang, p.tagline)}
                  </span>
                )}
              </p>
            </div>

            <ul className="m-0 list-none p-0">
              {PLATFORMS.map((k, i) => (
                <li key={k}>
                  <a
                    href={repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-4 py-4 no-underline transition-colors ${i > 0 ? `border-t border-[var(--ha-outline)]` : ""}`}
                  >
                    <span className="font-mono text-[.72rem] tabular-nums text-[var(--ha-on-variant)]">
                      0{i + 1}
                    </span>
                    <span className="text-[.98rem] font-bold text-[var(--ha-on-surface)]">
                      {t(lang, `hearai.${k}`)}
                    </span>
                    <span
                      aria-hidden="true"
                      className="ml-auto text-[var(--ha-primary)]"
                    >
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- 收尾 ---------- */}
        <section
          className="mt-16 rounded-[28px] bg-[var(--ha-primary-container)] px-7 py-12 text-center md:px-12"
          aria-labelledby="hearai-end-title"
        >
          <h2
            id="hearai-end-title"
            className="mx-auto m-0 max-w-[24ch] text-[clamp(1.45rem,4vw,2.05rem)] font-extrabold leading-[1.32] tracking-[-.025em] text-[var(--ha-on-primary-container)]"
          >
            {t(lang, "hearai.endTitle")}
          </h2>
          <p className="mx-auto mt-4 max-w-[48ch] text-[.98rem] leading-[1.75] text-[var(--ha-on-primary-container)]/75">
            {t(lang, "hearai.endSub")}
          </p>
          <p className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
            <a
              href={repo}
              target="_blank"
              rel="noopener noreferrer"
              className={`${pill} bg-[var(--ha-primary)] text-white shadow-[0_10px_26px_rgb(255_122_0/.32)]`}
            >
              {t(lang, "hearai.ctaGithub")}
            </a>
            <a
              href={SITE.email}
              className="inline-flex h-12 items-center px-2 text-[.95rem] font-bold text-[var(--ha-on-primary-container)] no-underline underline-offset-4 hover:underline"
            >
              {t(lang, "contact.emailCta")}
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
