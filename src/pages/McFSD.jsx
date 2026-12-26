import { useLang } from "../hooks/useLang";
import { t, pick } from "../lib/i18n";
import PROJECTS from "../data/projects";
import MCFSD from "../data/mcfsd.json";

const clampPct = (n) => Math.max(0, Math.min(100, Number(n) || 0));

const rawMilestones = (Array.isArray(MCFSD.milestones) ? MCFSD.milestones : [])
  .filter((m) => m && m.content)
  .map((m) => ({
    version: Math.max(0, Number(m.version) || 0),
    content: m.content,
    finished: m.finished === true,
  }))
  .sort((a, b) => a.version - b.version);

const minVersion = rawMilestones[0]?.version ?? 0;
const maxVersion = rawMilestones[rawMilestones.length - 1]?.version ?? 0;
const versionSpan = maxVersion - minVersion;

const allMilestones = rawMilestones.map((m) => ({
  ...m,
  progress:
    versionSpan > 0
      ? clampPct(((m.version - minVersion) / versionSpan) * 100)
      : 0,
}));

const currentVersion = allMilestones
  .filter((m) => m.finished)
  .reduce((max, m) => Math.max(max, m.version), 0);

const contentOf = (lang, c) =>
  typeof c === "string" ? c : pick(lang, c || {});

export default function McFSD() {
  const lang = useLang();
  const p = PROJECTS.find((x) => x.slug === "mc-fsd");
  const repo = p?.repo && p.repo !== "#" ? p.repo : "#";
  const weights =
    MCFSD.weightsUrl && MCFSD.weightsUrl !== "#"
      ? MCFSD.weightsUrl
      : repo !== "#"
        ? `${repo}/releases`
        : "#";

  const btn =
    "inline-flex h-12 items-center justify-center rounded-full px-7 text-[.95rem] font-bold no-underline transition-[transform,background-color] duration-200 hover:-translate-y-0.5";

  return (
    <div className="bg-[var(--mc-bg)] text-[var(--mc-fg)]">
      {/* ---------- 大封面 ---------- */}
      <section
        className="relative isolate overflow-hidden bg-[var(--mc-bg-2)]"
        aria-labelledby="mcfsd-title"
      >
        <img
          src="/mcfsd-cover.jpg"
          alt={t(lang, "mcfsd.coverAlt")}
          className="mcfsd-cover-img absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgb(7 19 11 / .94) 0%, rgb(7 19 11 / .55) 45%, rgb(7 19 11 / .08) 75%)",
          }}
        />
        <div className="relative mx-auto flex min-h-[clamp(420px,68svh,660px)] w-full max-w-[1120px] flex-col items-center justify-center px-5 pb-[clamp(110px,20svh,170px)] pt-16 [perspective:900px]">
          <h1
            id="mcfsd-title"
            data-text={t(lang, "mcfsd.title")}
            className="mcfsd-title m-0 text-center text-[clamp(1.2rem,6.4vw,4.6rem)] font-extrabold leading-[1.1] text-white"
          >
            {t(lang, "mcfsd.title")}
          </h1>
        </div>
        <div className="mcfsd-actions absolute inset-x-0 bottom-[clamp(28px,5svh,56px)] z-10 flex flex-wrap items-center justify-center gap-3.5 px-6">
          <a
            href={repo}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btn} border-2 border-white/70 bg-black/45 text-white shadow-[0_8px_24px_rgb(0_0_0/.35)] backdrop-blur-md hover:bg-black/65`}
          >
            {t(lang, "mcfsd.github")}
          </a>
          <a
            href={weights}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btn} mcfsd-btn-glow bg-[var(--mc-accent)] text-[#07130b] hover:bg-[var(--mc-accent-2)]`}
          >
            {t(lang, "mcfsd.weights")}
          </a>
        </div>
      </section>

      {/* ---------- 进度追踪 ---------- */}
      <section
        id="mcfsd-progress"
        className="relative py-[clamp(56px,9svh,100px)]"
        aria-labelledby="mcfsd-progress-title"
      >
        <div className="container-zz">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div>
              <p className="m-0 font-mono text-[.78rem] uppercase tracking-[.22em] text-[var(--mc-variant)]">
                {t(lang, "mcfsd.progressEyebrow")}
              </p>
              <h2
                id="mcfsd-progress-title"
                className="m-0 mt-2 text-[clamp(1.9rem,4.5vw,2.8rem)] font-extrabold leading-[1.1]"
              >
                {t(lang, "mcfsd.progressTitle")}
              </h2>
            </div>
            <div className="flex items-baseline gap-3 rounded-full border border-[var(--mc-line)] bg-[var(--mc-bg-2)] px-5 py-2.5">
              <span className="text-[.85rem] text-[var(--mc-variant)]">
                {t(lang, "mcfsd.milestone")}
              </span>
              <strong className="font-mono text-[1.4rem] leading-none text-[var(--mc-accent)]">
                {currentVersion > 0 ? `v${currentVersion}` : "—"}
              </strong>
            </div>
          </div>

          <div className="mt-10 overflow-x-auto pb-2 md:mt-12">
            <div className="min-w-[1040px] px-6">
              <ol className="relative m-0 h-[300px] list-none p-0">
                <li
                  aria-hidden="true"
                  className="absolute left-0 right-0 top-1/2 h-3 -translate-y-1/2 overflow-hidden rounded-full border border-[var(--mc-line)] bg-[var(--mc-track)]"
                >
                  <span className="absolute inset-0 flex justify-between">
                    {Array.from({ length: 11 }, (_, k) => (
                      <span key={k} className="w-px bg-[var(--mc-line)]" />
                    ))}
                  </span>
                  <span
                    className="relative block h-full rounded-full"
                    style={{
                      width: `${currentVersion > 0 ? allMilestones.find((m) => m.finished && m.version === currentVersion)?.progress ?? 0 : 0}%`,
                      background:
                        "linear-gradient(90deg, var(--mc-accent), var(--mc-accent-2))",
                    }}
                  />
                </li>
                {allMilestones.map((m, i) => {
                  const above = i % 2 === 0;
                  const shift =
                    m.progress <= 0
                      ? "translateX(0)"
                      : m.progress >= 100
                        ? "translateX(-100%)"
                        : "translateX(-50%)";
                  const align =
                    m.progress <= 0
                      ? "items-start text-left"
                      : m.progress >= 100
                        ? "items-end text-right"
                        : "items-center text-center";
                  return (
                    <li
                      key={`${m.version}-${i}`}
                      data-milestone={m.version}
                      data-finished={m.finished || undefined}
                      className="absolute top-1/2 h-0"
                      style={{ left: `${m.progress}%` }}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute left-0 w-px -translate-x-1/2 bg-[var(--mc-line)]"
                        style={{ height: 36, [above ? "bottom" : "top"]: 0 }}
                      />
                      <span
                        aria-hidden="true"
                        className={
                          m.finished
                            ? "absolute left-0 top-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[var(--mc-bg)] bg-[var(--mc-accent)]"
                            : "absolute left-0 top-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--mc-variant)] bg-[var(--mc-bg)]"
                        }
                      />
                      <div
                        className={`absolute flex w-max max-w-[130px] flex-col gap-1 ${align}`}
                        style={{
                          left: 0,
                          [above ? "bottom" : "top"]: 40,
                          transform: shift,
                        }}
                      >
                        <span
                          className={`font-mono text-[.85rem] font-extrabold leading-none ${m.finished ? "text-[var(--mc-accent)]" : "text-[var(--mc-variant)]"}`}
                        >
                          v{m.version}
                        </span>
                        <span
                          className={`text-[.86rem] font-semibold leading-snug ${m.finished ? "text-[var(--mc-fg)]" : "text-[var(--mc-variant)] opacity-75"}`}
                        >
                          {contentOf(lang, m.content)}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
