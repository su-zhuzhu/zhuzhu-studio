import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang";
import { t, pick } from "../lib/i18n";
import PROJECTS from "../data/projects";
import Reveal from "./Reveal";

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

          <div className="flex flex-col md:order-3 md:items-start">
            <p className="m-0 text-[1.06rem] font-extrabold">
              {pick(lang, p.tagline)}
            </p>
            <p className="m-0 mt-1 max-w-[46ch] text-[.95rem] leading-relaxed opacity-70">
              {pick(lang, p.desc)}
            </p>
            <p className="m-0 mt-2">
              {p.page ? (
                <Link
                  data-goto
                  to={p.page}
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
