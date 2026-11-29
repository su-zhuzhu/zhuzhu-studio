import { Link } from "react-router-dom";
import { useLang, pathFor } from "../hooks/useLang";
import { t, pick } from "../lib/i18n";
import PROJECTS from "../data/projects";
import Reveal from "./Reveal";

/* 首页产品时间线：固定三栏 —— 产品标题在左、年+月节点在中、介绍在右。
 * 两侧区块各自贴自己那一栏的外缘（标题贴左、介绍贴右），但块内文字一律左对齐阅读。
 * 顺序读 projects.js 的 date（YYYY-MM，旧→新），同月按 order。
 * 脊柱画在节点格子里，所以手机（节点占最左一栏）和桌面（节点居中栏）共用同一条线。
 * order 类名写成字面量，别拼字符串 —— Tailwind 的 JIT 扫不到动态 class。 */
const byDate = (a, b) =>
  a.date === b.date ? a.order - b.order : a.date.localeCompare(b.date);

export default function Timeline() {
  const lang = useLang();
  const rows = PROJECTS.slice().sort(byDate);
  const newest = rows[rows.length - 1]?.date;

  return (
    <ol
      className="tl-list m-0 flex list-none flex-col p-0"
      aria-label={t(lang, "timeline.title")}
    >
      {rows.map((p, i) => (
        <Reveal
          as="li"
          key={p.slug}
          i={i % 3}
          data-tl-row
          className="tl-row relative grid grid-cols-[78px_1fr] items-stretch gap-x-4 md:grid-cols-[0.75fr_300px_1fr] md:gap-x-8"
        >
          {/* 中间节点：上一年、下一月 */}
          <div className="relative row-span-2 flex flex-col items-center justify-center md:order-2 md:row-span-1">
            <span aria-hidden="true" className="tl-rail" />
            <span
              data-tl-date={p.date}
              className={`relative z-10 flex h-[62px] w-[62px] flex-col items-center justify-center rounded-full border-[3px] border-ink leading-none md:h-[78px] md:w-[78px] ${
                p.date === newest
                  ? "bg-pinky"
                  : p.featured
                    ? "bg-brand"
                    : "bg-white"
              }`}
            >
              <b className="font-mono text-[.9rem] font-extrabold tracking-[-.02em] md:text-[1.05rem]">
                {p.date.slice(0, 4)}
              </b>
              <i className="font-mono text-[.72rem] not-italic opacity-65 md:text-[.85rem]">
                {p.date.slice(5)}
              </i>
            </span>
          </div>

          {/* 左：产品标题（纯标题，不做链接；入口在右侧的 GitHub ↗） */}
          <div className="flex flex-col md:order-1 md:text-left">
            <h3 className="m-0 text-[clamp(1.25rem,2.3vw,1.65rem)] font-extrabold leading-tight">
              {pick(lang, p.name)}
              {p.featured && (
                <span className="ml-2 inline-block align-middle rounded-full border-2 border-ink bg-brand px-2 text-[.65rem] font-extrabold tracking-wide">
                  {t(lang, "timeline.star")}
                </span>
              )}
            </h3>
          </div>

          {/* 右：产品介绍 —— 整块贴右栏右缘（items-end 把每段收成 fit-content 靠右），块内文字仍左对齐 */}
          <div className="flex flex-col md:order-3 md:items-start">
            <p className="m-0 text-[1.06rem] font-extrabold">
              {pick(lang, p.tagline)}
            </p>
            <p className="m-0 mt-1 max-w-[46ch] text-[.95rem] leading-relaxed opacity-70">
              {pick(lang, p.desc)}
            </p>
            <p className="m-0 mt-2">
              {/* 有本站详情页 → 站内跳转；只有 repo → 开仓库；两者都没有 → 置灰不可点 */}
              {p.page ? (
                <Link
                  data-goto
                  to={pathFor(lang, p.page)}
                  className="font-mono text-[.78rem] font-bold underline underline-offset-4 decoration-2 hover:no-underline"
                >
                  Goto ↗
                </Link>
              ) : p.repo && p.repo !== "#" ? (
                <a
                  data-goto
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[.78rem] font-bold underline underline-offset-4 decoration-2 hover:no-underline"
                >
                  Goto ↗
                </a>
              ) : (
                <span
                  data-goto=""
                  aria-disabled="true"
                  className="font-mono text-[.78rem] font-bold text-ink/30 select-none"
                >
                  Goto ↗
                </span>
              )}
            </p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
