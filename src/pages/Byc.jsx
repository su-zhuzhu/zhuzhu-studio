import { useLang } from "../hooks/useLang";
import { t } from "../lib/i18n";
import SITE from "../data/site";
import Reveal from "../components/Reveal";

/* Buy Your Country —— 蓝黑夜航图主题（.theme-byc，见 index.css），只讲玩法，不讲怎么开发。
 * 玩法细节都对着 byc-client / byc-server 的实际行为：城市有面积 / 人口 / 热度 / 报价，
 * 出价必须等于报价，税率 0–30，每小时按公式产税并要手动收取，改税率要等 6 小时，
 * 新买的城 10 分钟内抢不走，连成一片的同旗合并成一面旗，只有市级区域能画旗。
 * 句子在 i18n 的 byc.*；数值与公式是产品常量，改它们不用翻文案。 */

/* 顶部 120px 完全留纯色，网格从 hero 中下部才淡入 ——
   导航条的底色就是 --shell-bg = --byc-bg，所以栏和海报是连续一块，交界不会长出花纹。 */
const GRID = {
  backgroundImage:
    "linear-gradient(var(--byc-line) 1px, transparent 1px), linear-gradient(90deg, var(--byc-line) 1px, transparent 1px)",
  backgroundSize: "64px 64px, 64px 64px",
  maskImage:
    "linear-gradient(to bottom, transparent 0, transparent 120px, #000 340px)",
  WebkitMaskImage:
    "linear-gradient(to bottom, transparent 0, transparent 120px, #000 340px)",
};

const STEPS = [1, 2, 3, 4];
const RULES = [
  { k: "r1", value: "30" },
  { k: "r2", value: "6" },
  { k: "r3", value: "10" },
  { k: "r4", value: "3" },
];

/* 实时统计目前是演示数据，接上服务端结算后整体替换：
 *   STATS   三个大盘数字（城市总数 / 在线玩家 / 单笔最高交易额）
 *   FLAGS   名下城市最多的三个国家——同时给 emoji 和 code，
 *           因为 Windows 等平台不渲染地区指示符旗帜，只有 code 才看得见
 *   PLAYERS 名下城市最多的三位玩家
 */
const STATS = [
  { k: "statCities", value: "12,486" },
  { k: "statPlayers", value: "328" },
  { k: "statDeal", value: "$86.4M" },
];
const FLAGS = [
  { code: "JP", emoji: "", cities: 1284 },
  { code: "DE", emoji: "", cities: 1102 },
  { code: "BR", emoji: "", cities: 967 },
];
const PLAYERS = [
  { name: "芝士团子", cities: 214 },
  { name: "芋泥波波", cities: 198 },
  { name: "小饼干", cities: 176 },
];
/* 热度就是城市报价公式里那个 hot：抢的人越多越高，越高越贵 */
const HOT = [
  { name: "东京", hot: 98 },
  { name: "首尔", hot: 94 },
  { name: "伦敦", hot: 91 },
];
/* 最有价值 = 当前报价最高，报价由基础价值 / 热度 / 税率一起算出来 */
const VALUE = [
  { name: "纽约", price: "$21.6M" },
  { name: "东京", price: "$18.9M" },
  { name: "伦敦", price: "$16.4M" },
];

export default function Byc() {
  const lang = useLang();
  const play = SITE.bycPlay;

  const surface =
    "rounded-[var(--byc-radius)] border border-[var(--byc-line)] bg-[var(--byc-surface)]";
  const label = "font-mono text-[.84rem] uppercase text-[var(--byc-variant)]";
  const playBtn =
    "inline-flex h-12 items-center rounded-full bg-[var(--byc-accent)] px-8 text-[.95rem] font-bold text-white no-underline transition-transform duration-200 hover:-translate-y-[2px]";

  return (
    <div className="bg-[var(--byc-bg)] text-[var(--byc-fg)]">
      {/* ---------- 夜航图开场 ---------- */}
      <section
        className="relative overflow-hidden border-b border-[var(--byc-line)] bg-[var(--byc-bg)]"
        aria-labelledby="byc-title"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-60"
          style={GRID}
        />
        <div
          aria-hidden="true"
          className="absolute bottom-[-320px] left-1/2 h-[620px] w-[900px] -translate-x-1/2"
          style={{
            background:
              "radial-gradient(closest-side, rgb(63 125 255 / .2), transparent)",
          }}
        />
        <div className="relative mx-auto w-full max-w-[1080px] px-6 pb-[clamp(52px,10svh,84px)] pt-[clamp(40px,7svh,76px)]">
          <h1
            id="byc-title"
            className="m-0 mt-0 max-w-[15ch] text-[clamp(2.4rem,7.4vw,4.2rem)] font-extrabold leading-[1.03] tracking-[-.04em]"
          >
            {t(lang, "byc.title")}
          </h1>
          <p className="m-0 mt-5 max-w-[52ch] text-[clamp(1rem,2.3vw,1.14rem)] leading-[1.8] text-[var(--byc-variant)]">
            {t(lang, "byc.lead")}
          </p>
          <p className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href={play}
              target="_blank"
              rel="noopener noreferrer"
              className={playBtn}
            >
              {t(lang, "byc.ctaPlay")}
            </a>
            <span className="text-[.9rem] text-[var(--byc-variant)]">
              {t(lang, "byc.ctaNote")}
            </span>
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1080px] px-6 pb-28">
        {/* ---------- 实时统计 ---------- */}
        <section
          className="pt-[clamp(24px,4svh,44px)]"
          aria-labelledby="byc-stats-title"
        >
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <h2
              id="byc-stats-title"
              className="m-0 text-[clamp(1.6rem,4.4vw,2.3rem)] font-extrabold tracking-[-.025em]"
            >
              {t(lang, "byc.statsTitle")}
            </h2>
          </div>

          {/* 三个大盘数字 */}
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {STATS.map((s) => (
              <div key={s.k} data-byc-stat className={`${surface} px-6 py-6`}>
                <p className="m-0 font-mono text-[clamp(1.9rem,5.2vw,2.5rem)] font-extrabold leading-none tracking-[-.035em] text-[var(--byc-accent-2)] tabular-nums">
                  {s.value}
                </p>
                <p className="m-0 mt-4 text-[.95rem] font-bold">
                  {t(lang, `byc.${s.k}Label`)}
                </p>
              </div>
            ))}
          </div>

          {/* 两块榜单：城市最多的三面旗 / 三个人 */}
          <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div data-byc-board="flags" className={`${surface} p-6`}>
              <p className={`m-0 ${label}`}>{t(lang, "byc.boardFlagTitle")}</p>
              <ol className="m-0 mt-4 list-none space-y-1 p-0">
                {FLAGS.map((f, i) => (
                  <li
                    key={f.code}
                    data-byc-flag
                    className="flex items-center gap-4 rounded-[12px] px-1.5 py-2.5"
                  >
                    <span className="w-3 font-mono text-[.78rem] tabular-nums text-[var(--byc-variant)]">
                      {i + 1}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[1.35rem] leading-none"
                    >
                      {f.emoji}
                    </span>
                    <span className="font-mono text-[.82rem] tracking-[.14em] text-[var(--byc-fg)]">
                      {f.code}
                    </span>
                    <span className="ml-auto font-mono text-[.98rem] font-bold tabular-nums text-[var(--byc-accent-2)]">
                      {f.cities}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div data-byc-board="players" className={`${surface} p-6`}>
              <p className={`m-0 ${label}`}>
                {t(lang, "byc.boardPlayerTitle")}
              </p>
              <ol className="m-0 mt-4 list-none space-y-1 p-0">
                {PLAYERS.map((w, i) => (
                  <li
                    key={w.name}
                    data-byc-player
                    className="flex items-center gap-4 rounded-[12px] px-1.5 py-2.5"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--byc-accent-soft)] font-mono text-[.72rem] font-bold text-[var(--byc-fg)]"
                    >
                      {i + 1}
                    </span>
                    <span className="text-[.95rem] font-bold">{w.name}</span>
                    <span className="ml-auto font-mono text-[.98rem] font-bold tabular-nums text-[var(--byc-accent-2)]">
                      {w.cities}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div data-byc-board="hot" className={`${surface} p-6`}>
              <p className={`m-0 ${label}`}>{t(lang, "byc.boardHotTitle")}</p>
              <ol className="m-0 mt-4 list-none space-y-3.5 p-0">
                {HOT.map((c, i) => (
                  <li
                    key={c.name}
                    data-byc-hot
                    className="flex items-center gap-3"
                  >
                    <span className="w-3 font-mono text-[.78rem] tabular-nums text-[var(--byc-variant)]">
                      {i + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline gap-2">
                        <span className="truncate text-[.95rem] font-bold">
                          {c.name}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-1.5 block h-[4px] w-full overflow-hidden rounded-full bg-[var(--byc-line)]"
                      >
                        <span
                          className="block h-full rounded-full bg-[var(--byc-accent-2)]"
                          style={{ width: `${c.hot}%` }}
                        />
                      </span>
                    </span>
                    <span className="font-mono text-[.9rem] font-bold tabular-nums text-[var(--byc-accent-2)]">
                      {c.hot}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div data-byc-board="value" className={`${surface} p-6`}>
              <p className={`m-0 ${label}`}>{t(lang, "byc.boardValueTitle")}</p>
              <ol className="m-0 mt-4 list-none space-y-1 p-0">
                {VALUE.map((c, i) => (
                  <li
                    key={c.name}
                    data-byc-value
                    className="flex items-center gap-3 rounded-[12px] px-1.5 py-2.5"
                  >
                    <span className="w-3 font-mono text-[.78rem] tabular-nums text-[var(--byc-variant)]">
                      {i + 1}
                    </span>
                    <span className="flex min-w-0 items-baseline gap-2">
                      <span className="truncate text-[.95rem] font-bold">
                        {c.name}
                      </span>
                    </span>
                    <span className="ml-auto font-mono text-[.9rem] font-bold tabular-nums text-[var(--byc-accent-2)]">
                      {c.price}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <p className="m-0 mt-4 text-[.84rem] text-[var(--byc-variant)]">
            {t(lang, "byc.statsNote")}
          </p>
        </section>

        {/* ---------- 一个循环 ---------- */}
        <section
          className="pt-[clamp(48px,8svh,88px)]"
          aria-labelledby="byc-loop-title"
        >
          <h2
            id="byc-loop-title"
            className="m-0 text-[clamp(1.6rem,4.4vw,2.3rem)] font-extrabold tracking-[-.025em]"
          >
            {t(lang, "byc.loopTitle")}
          </h2>
          <p className="m-0 mt-3 max-w-[58ch] text-[1rem] leading-[1.8] text-[var(--byc-variant)]">
            {t(lang, "byc.loopSub")}
          </p>

          <ol className="m-0 mt-10 grid list-none gap-4 p-0 md:grid-cols-2">
            {STEPS.map((n) => (
              <Reveal
                as="li"
                key={n}
                i={n - 1}
                data-byc-step
                className={`${surface} flex gap-5 p-6`}
              >
                <span className="font-mono text-[1.5rem] font-bold leading-none text-[var(--byc-accent)]">
                  0{n}
                </span>
                <div>
                  <h3 className="m-0 text-[1.05rem] font-bold tracking-[-.01em]">
                    {t(lang, `byc.s${n}Title`)}
                  </h3>
                  <p className="m-0 mt-2 text-[.93rem] leading-[1.75] text-[var(--byc-variant)]">
                    {t(lang, `byc.s${n}Desc`)}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* ---------- 规则数值 ---------- */}
        <section
          className="pt-[clamp(48px,8svh,88px)]"
          aria-labelledby="byc-rule-title"
        >
          <h2
            id="byc-rule-title"
            className="m-0 text-[clamp(1.6rem,4.4vw,2.3rem)] font-extrabold tracking-[-.025em]"
          >
            {t(lang, "byc.ruleTitle")}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RULES.map((r) => (
              <div key={r.k} data-byc-rule className={`${surface} px-6 py-7`}>
                <p className="m-0 font-mono text-[clamp(1.7rem,4.6vw,2.2rem)] font-extrabold leading-none tracking-[-.03em]">
                  {r.value}
                </p>
                <p className="m-0 mt-4 text-[.95rem] font-bold">
                  {t(lang, `byc.${r.k}Label`)}
                </p>
                <p className="m-0 mt-1.5 text-[.86rem] leading-[1.7] text-[var(--byc-variant)]">
                  {t(lang, `byc.${r.k}Note`)}
                </p>
              </div>
            ))}
          </div>
          <p className="m-0 mt-5 text-[.86rem] leading-[1.7] text-[var(--byc-variant)]">
            {t(lang, "byc.ruleNote")}
          </p>
        </section>

        {/* ---------- 收尾 ---------- */}
        <section
          className="mt-[clamp(48px,8svh,88px)] rounded-[24px] border border-[var(--byc-line)] bg-[var(--byc-bg-2)] px-7 py-12 md:px-12"
          aria-labelledby="byc-end-title"
        >
          <h2
            id="byc-end-title"
            className="m-0 max-w-[24ch] text-[clamp(1.5rem,4.2vw,2.3rem)] font-extrabold leading-[1.32] tracking-[-.03em]"
          >
            {t(lang, "byc.endTitle")}
          </h2>
          <p className="m-0 mt-4 max-w-[52ch] text-[.98rem] leading-[1.8] text-[var(--byc-variant)]">
            {t(lang, "byc.endSub")}
          </p>
          <p className="mt-8">
            <a
              href={play}
              target="_blank"
              rel="noopener noreferrer"
              className={playBtn}
            >
              {t(lang, "byc.ctaPlay")}
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
