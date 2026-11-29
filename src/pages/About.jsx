import { useLang } from "../hooks/useLang";
import { t } from "../lib/i18n";
import Cat from "../components/Cat";
import Reveal from "../components/Reveal";

export default function About() {
  const lang = useLang();
  return (
    <>
      <section
        className="container-zz pb-7 pt-10 md:pt-14"
        aria-labelledby="about-title"
      >
        <h1 id="about-title" className="text-[clamp(2rem,5.5vw,3.4rem)]">
          {t(lang, "about.title")}
        </h1>
        <p className="max-w-[52ch] opacity-85">{t(lang, "about.sub")}</p>
      </section>

      <section
        className="container-zz pt-2 pb-12 md:pb-16"
        aria-labelledby="story-title"
      >
        <h2 id="story-title">{t(lang, "about.storyTitle")}</h2>
        <div className="max-w-[62ch] space-y-4 text-[1.02rem]">
          <p className="m-0">{t(lang, "about.story1")}</p>
          <p className="m-0">{t(lang, "about.story2")}</p>
          <p className="m-0">{t(lang, "about.story3")}</p>
        </div>
      </section>

      <section
        id="mascot"
        className="rule-soft rule-soft-t bg-brand-soft py-12 md:py-16"
        aria-labelledby="mascot-title"
      >
        <div className="container-zz">
          <h2 id="mascot-title">{t(lang, "about.mascotTitle")}</h2>
          <div className="mt-4 grid items-center gap-8 lg:grid-cols-[.9fr_1.1fr]">
            <div className="max-w-[62ch]">
              <span className="mt-3 inline-block overflow-hidden rounded-[18px] border-[3px] border-ink shadow-[var(--shadow-pop)]">
                <img
                  src="/logo.jpg"
                  width="140"
                  height="140"
                  alt={t(lang, "hero.catAlt")}
                  className="block object-cover"
                />
              </span>
              <p className="text-[1.02rem] mt-3">{t(lang, "about.mascot1")}</p>
            </div>
            <div className="text-center">
              <p className="text-[.85rem] opacity-75">
                {t(lang, "about.mascot2")}
              </p>
              <Cat className="mx-auto w-[min(280px,64vw)]" />
            </div>
          </div>
        </div>
      </section>

      <section
        className="container-zz py-12 pb-24 md:py-16 md:pb-32"
        aria-labelledby="principles-title"
      >
        <h2 id="principles-title">{t(lang, "about.pTitle")}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <Reveal
              key={n}
              i={n - 1}
              className="rounded-[28px] border-[3px] border-ink bg-white p-5 font-semibold shadow-[var(--shadow-pop)]"
            >
              <span className="mb-3 inline-flex h-[38px] w-[38px] items-center justify-center rounded-full border-[3px] border-ink bg-brand font-extrabold">
                {n}
              </span>
              <p className="m-0">{t(lang, "about.p" + n)}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
