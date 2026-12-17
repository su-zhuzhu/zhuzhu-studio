import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang";
import { t, pick } from "../lib/i18n";
import PROJECTS from "../data/projects";
import Reveal from "./Reveal";

const LIMIT = 6;
const byDateDesc = (a, b) => b.date.localeCompare(a.date);

function CardLink({ p, className, children }) {
  if (p.page) {
    return (
      <Link data-goto to={p.page} className={className}>
        {children}
      </Link>
    );
  }
  if (p.repo && p.repo !== "#") {
    return (
      <a
        data-goto
        href={p.repo}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }
  return (
    <span
      data-goto
      aria-disabled="true"
      className={`${className} cursor-default`}
    >
      {children}
    </span>
  );
}

export default function Cards() {
  const lang = useLang();
  const rows = PROJECTS.slice().sort(byDateDesc).slice(0, LIMIT);

  return (
    <ul
      className="m-0 grid list-none gap-4 p-0 md:grid-cols-2 md:gap-5"
      aria-label={t(lang, "timeline.title")}
    >
      {rows.map((p, i) => (
        <Reveal as="li" key={p.slug} i={i % 2} data-card={p.slug}>
          <CardLink
            p={p}
            className="flex h-[240px] flex-col justify-center overflow-hidden rounded-[24px] bg-white p-6 text-ink shadow-[var(--shadow-soft)] transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgb(31_27_22/0.16)] md:p-7"
          >
            <h3 className="m-0 text-center text-[clamp(1.3rem,2.2vw,1.6rem)] font-extrabold leading-[1.15] tracking-[-.01em]">
              {pick(lang, p.name)}
              {p.featured && (
                <span
                  data-star
                  className="ml-2 inline-block align-middle rounded-full bg-brand px-2.5 py-0.5 text-[.68rem] font-extrabold tracking-wide"
                >
                  {t(lang, "timeline.star")}
                </span>
              )}
            </h3>
            <p className="m-0 mt-3 text-center text-[1.02rem] font-bold opacity-80">
              {pick(lang, p.tagline)}
            </p>
            <p className="m-0 mt-6 line-clamp-5 text-left text-[.95rem] leading-relaxed opacity-70">
              {pick(lang, p.desc)}
            </p>
          </CardLink>
        </Reveal>
      ))}
    </ul>
  );
}
