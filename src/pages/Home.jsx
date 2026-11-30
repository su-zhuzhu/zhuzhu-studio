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
      {/* 大海报 */}
      <section
        className="relative overflow-hidden rule-soft bg-brand text-ink"
        aria-labelledby="hero-title"
      >
        {/* 爪印只在相邻带以下浮动：紧贴导航条那一段必须是纯 bg-brand。
            section 自己是 overflow-hidden，所以旧写法 -top-11 那只会被裁在导航条下沿上，
            看起来像半个脚印压着一条边 —— 现在整层用 mask 收顶（同 Byc 的 GRID 一个思路），
            位置再怎么挪也漏不进这条带。 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0, transparent var(--hero-band), #000 calc(var(--hero-band) + 150px))",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0, transparent var(--hero-band), #000 calc(var(--hero-band) + 150px))"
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
              {/* 新建的 /hearai 页需要入口，"前往官网"就接在这里（要退回作品页改回 "/works" 即可） */}
              <Link to="/hearai" className="btn btn-primary">
                {t(lang, "hero.ctaWebsite")}
              </Link>
              {/* 下载入口落在 /hearai 的「下载 HearAI」一节（锚点 id=hearai-get） */}
              <Link to="/hearai#hearai-get" className="btn btn-ghost">
                {t(lang, "hero.ctaDownload")}
              </Link>
            </p>
          </div>
          {/* 竖放右倾的手机概念图（外壳负责 rotate，浮动动画交给外层，两个 transform 不能写在同一层） */}
          <div className="hero-phone-float mx-auto w-fit">
            <Phone label={t(lang, "hero.phoneAlt")} tilt={8}>
              <HearAiCover />
            </Phone>
          </div>
        </div>
      </section>

      {/* 产品时间线：取代原来的 3 个满幅版面 */}
      <section
        className="py-[clamp(48px,8svh,112px)]"
        aria-labelledby="releases-title"
      >
        <div className="container-zz">
          {/* 标题居左、说明文字居右，底边对齐；手机端退回上下堆叠 */}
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
