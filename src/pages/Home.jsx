import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang";
import { t } from "../lib/i18n";
import Phone from "../components/Phone";
import { HearAiCover } from "../components/covers";
import Timeline from "../components/Timeline";
import { Paw } from "../components/Sprite";

export default function Home() {
  const lang = useLang();

  return (
    <>
      <section
        className="relative overflow-hidden rule-soft bg-brand text-ink"
        aria-labelledby="hero-title"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0, transparent var(--hero-band), #000 calc(var(--hero-band) + 150px))",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0, transparent var(--hero-band), #000 calc(var(--hero-band) + 150px))",
          }}
        >
          <Paw className="absolute -left-8 top-[22%] h-[130px] w-[130px] -rotate-[24deg] opacity-[.12]" />
          <Paw className="absolute bottom-[10%] left-[40%] h-[90px] w-[90px] rotate-[14deg] opacity-[.12]" />
          <Paw className="absolute right-[5%] top-[26%] h-[170px] w-[170px] rotate-[28deg] opacity-[.12]" />
        </div>
        <div className="container-zz grid min-h-[clamp(430px,64svh,680px)] items-center gap-7 py-[clamp(40px,7svh,96px)] md:grid-cols-[1.1fr_.9fr]">
          <div>
            <h1 id="hero-title" className="text-[clamp(2.5rem,6.5vw,4.3rem)]">
              {t(lang, "hero.title")}
            </h1>
            <p className="max-w-[44ch] text-[1.12rem] opacity-90">
              {t(lang, "hero.sub")}
            </p>
            <p className="mt-7 flex flex-wrap gap-3.5">
              <Link to="/hearai" className="btn btn-primary">
                {t(lang, "hero.ctaWebsite")}
              </Link>
              <Link to="/hearai#hearai-get" className="btn btn-ghost">
                {t(lang, "hero.ctaDownload")}
              </Link>
            </p>
          </div>
          <div className="hero-phone-float mx-auto w-fit">
            <Phone label={t(lang, "hero.phoneAlt")} tilt={8}>
              <HearAiCover />
            </Phone>
          </div>
        </div>
      </section>

      <section
        className="py-[clamp(48px,8svh,112px)]"
        aria-labelledby="releases-title"
      >
        <div className="container-zz">
          <div className="grid items-end gap-x-12 gap-y-2 md:grid-cols-[1.1fr_1fr]">
            <h2
              id="releases-title"
              className="m-0 text-[clamp(2rem,4.8vw,3rem)] leading-[1.15]"
            >
              {t(lang, "timeline.title")}
            </h2>
            <p className="m-0 pb-1 text-[1.02rem] opacity-80">
              {t(lang, "timeline.sub")}
            </p>
          </div>
          <div className="mt-12 md:mt-16">
            <Timeline />
          </div>
        </div>
      </section>
    </>
  );
}
