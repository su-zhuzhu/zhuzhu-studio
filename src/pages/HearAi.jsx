import { useEffect, useState } from "react";
import { useLang } from "../hooks/useLang";
import { t, pick } from "../lib/i18n";
import PROJECTS from "../data/projects";
import SITE from "../data/site";
import Reveal from "../components/Reveal";

const HERO_BARS = [
  10, 22, 14, 30, 18, 40, 24, 34, 16, 28, 44, 20, 36, 12, 26, 38, 22, 32, 14,
  42, 18, 28, 12,
];
const FEATURES = [1, 2, 3, 4];

const STATS = [
  { key: "totalSentenceCount", label: "statSentences", fmt: "count" },
  { key: "sentenceUpdatedAt", label: "statUpdated", fmt: "ymd" },
  { key: "userSentenceTotalCount", label: "statLearned", fmt: "count" },
];

const STAT_PENDING = "—";

const showStat = (value, fmt) =>
  typeof value !== "number" || !Number.isFinite(value)
    ? STAT_PENDING
    : fmt === "ymd"
      ? String(value)
          .padStart(8, "0")
          .replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3")
      : value.toLocaleString("en-US");

const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
};

export default function HearAi() {
  const lang = useLang();
  const p = PROJECTS.find((x) => x.slug === "hearai");
  const repo = p?.repo && p.repo !== "#" ? p.repo : "#";
  const downloads = p?.downloads ?? [];
  const hrefOf = (d) => (d.url && d.url !== "#" ? d.url : repo);
  const [copied, setCopied] = useState("");
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (!copied) return undefined;
    const id = setTimeout(() => setCopied(""), 1800);
    return () => clearTimeout(id);
  }, [copied]);

  useEffect(() => {
    if (!SITE.hearaiStatApi) return undefined;
    const ctrl = new AbortController();
    fetch(SITE.hearaiStatApi, { signal: ctrl.signal, headers: { Accept: "application/json" } })
      .then((res) =>
        res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`)),
      )
      .then((body) => {
        if (body?.code !== 0 || !body.data) return;
        setStats(body.data);
      })
      .catch(() => {
        if (!ctrl.signal.aborted) setStats(null);
      });
    return () => ctrl.abort();
  }, []);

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
          </p>
        </div>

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

        {/* ---------- 实时数据 ---------- */}
        <section
          id="hearai-stats"
          className="mt-16 scroll-mt-[74px]"
          aria-labelledby="hearai-stats-title"
        >
          <div className={`${card} px-7 py-9 md:px-9`}>
            <h2
              id="hearai-stats-title"
              className="m-0 text-center text-[clamp(1.4rem,3.6vw,1.85rem)] font-extrabold tracking-[-.02em] text-[var(--ha-primary)]"
            >
              {t(lang, "hearai.statsTitle")}
            </h2>
            <dl className="m-0 mt-9 grid gap-x-6 gap-y-9 sm:grid-cols-3">
              {STATS.map((s) => (
                <div key={s.key} className="text-center">
                  <dt className="m-0 text-[.85rem] font-bold text-[var(--ha-on-variant)]">
                    {t(lang, `hearai.${s.label}`)}
                  </dt>
                  <dd className="m-0 mt-2 font-mono text-[clamp(1.85rem,5vw,2.45rem)] font-extrabold leading-none tracking-[-.03em] tabular-nums text-[var(--ha-on-surface)]">
                    {showStat(stats?.[s.key], s.fmt)}
                  </dd>
                </div>
              ))}
            </dl>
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
              {downloads.map((d, i) => (
                <li
                  key={d.key}
                  className={`flex flex-wrap items-center gap-x-3 ${i > 0 ? `border-t border-[var(--ha-outline)]` : ""}`}
                >
                  <a
                    href={hrefOf(d)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-w-0 flex-1 items-center gap-4 py-4 no-underline transition-colors"
                  >
                    <span className="font-mono text-[.72rem] tabular-nums text-[var(--ha-on-variant)]">
                      0{i + 1}
                    </span>
                    <span className="text-[.98rem] font-bold text-[var(--ha-on-surface)]">
                      {t(lang, `hearai.${d.key}`)}
                    </span>
                  </a>
                  {d.code && (
                    <button
                      type="button"
                      title={t(lang, "hearai.codeCopy")}
                      aria-label={t(lang, "hearai.codeCopy")}
                      onClick={() =>
                        copyText(d.code).then((ok) => ok && setCopied(d.key))
                      }
                      className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-dashed border-[var(--ha-outline)]/60 bg-[var(--ha-primary-container)]/45 px-3.5 text-[.78rem] font-bold text-[var(--ha-on-primary-container)] transition-colors hover:bg-[var(--ha-primary-container)]/80 active:scale-[.97]"
                    >
                      {copied === d.key ? (
                        <span>{t(lang, "hearai.codeCopied")}</span>
                      ) : (
                        <>
                          <span>{t(lang, "hearai.codeLabel")}</span>
                          <span className="font-mono text-[.9rem] tracking-[.06em]">
                            {d.code}
                          </span>
                        </>
                      )}
                    </button>
                  )}
                  <span aria-hidden="true" className="text-[var(--ha-primary)]">
                    →
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
