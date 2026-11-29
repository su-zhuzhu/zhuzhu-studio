import { useEffect, useState } from "react";
import { useLang } from "../hooks/useLang";
import { t, pick, reducedMotion } from "../lib/i18n";
import PROJECTS from "../data/projects";

/* 旗舰位的工作室橱窗：一个玻璃陈列柜，一页一件展品，每隔几秒自己翻页。
 *   铭牌（小标题 + 页码）/ 玻璃窗（emoji + 项目名 + 描述两行截断）/ 隔板
 * 展品就是 projects.js，加产品就自动多一页，不占词典。
 * 自己不写任何固定高度：高度 = 所在那一格（由左边产品线撑起来的行高），
 * 玻璃窗 flex-1 一直铺到隔板，展品在窗内垂直居中；行高不够时退回内容高度。
 * prefers-reduced-motion：不自动翻页（停在第一页），CSS 总开关也关掉翻页动画。 */
const TICK = 4800;

export default function Showcase({ className = "" }) {
  const lang = useLang();
  const items = PROJECTS.map((p) => ({
    slug: p.slug,
    emoji: p.emoji,
    name: pick(lang, p.name),
    desc: pick(lang, p.desc),
  }));
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reducedMotion() || items.length < 2) return undefined;
    const timer = setInterval(() => setI((n) => (n + 1) % items.length), TICK);
    return () => clearInterval(timer);
  }, [items.length]);

  const cur = items[Math.min(i, items.length - 1)];

  return (
    <div
      data-showcase
      aria-label={t(lang, "showcase.window")}
      className={`flex select-none flex-col gap-2 rounded-[22px] border-[3px] border-[var(--shell-edge)] bg-[var(--shell-card)] p-3 text-[var(--shell-on-panel)] shadow-[var(--shell-pop-sm)] ${className}`}
    >
      {/* 铭牌 */}
      <div className="flex shrink-0 items-baseline gap-2 px-1">
        <span className="font-mono text-[.8rem] opacity-55">
          {t(lang, "showcase.window")}
        </span>
        <span className="ml-auto font-mono text-[.66rem] tabular-nums opacity-55">
          {i + 1}/{items.length}
        </span>
      </div>

      {/* 玻璃窗：高度由展品自己撑（描述恒定两行 → 每页一样高），不再写死 min-h。
          展品必须留在正常流里，absolute 出来的内容不参与父级高度计算 */}
      <div className="relative flex flex-1 flex-col justify-center overflow-hidden rounded-[14px] border-2 border-[var(--shell-hair)] bg-[var(--shell-recess)] px-4 py-5">
        <div
          key={cur.slug}
          className="showcase-page flex flex-col items-center gap-1 text-center"
        >
          <span aria-hidden="true" className="text-[34px] leading-none">
            {cur.emoji}
          </span>
          <b className="mt-1 mb-2 text-[1.02rem] font-extrabold leading-tight">
            {cur.name}
          </b>
          {/* 用项目描述而不是 tagline；最多两行，超出省略号截断，柜面高度才恒定 */}
          <span className="line-clamp-2 text-[.8rem] leading-snug opacity-70">
            {cur.desc}
          </span>
        </div>
      </div>

      {/* 隔板 */}
      <div
        aria-hidden="true"
        className="h-[3px] shrink-0 rounded-full bg-ink/12"
      />
    </div>
  );
}
