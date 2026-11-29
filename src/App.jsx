import { Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Sprite from "./components/Sprite";
import { LangContext } from "./hooks/useLang";
import useRouteMeta from "./hooks/useRouteMeta";
import { t } from "./lib/i18n";
import About from "./pages/About";
import HearAi from "./pages/HearAi";
import Byc from "./pages/Byc";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Works from "./pages/Works";

/* 应用页 → 主题类：一个应用一套 --shell-* / 页面变量，外壳（导航/页脚/浮层）整体跟随换色。
   新增应用页在这里登记一行 + 在 index.css 加一块 .theme-<app>。 */
const SHELL_BY_PATH = { "/hearai": "theme-hearai", "/byc": "theme-byc" };
const matchShell = (clean) =>
  Object.keys(SHELL_BY_PATH).find((p) => clean.startsWith(p));

export default function App() {
  const { pathname } = useLocation();
  const lang = pathname.startsWith("/zh") ? "zh" : "en";
  useRouteMeta(lang, pathname);

  /* 应用页有自己的主题色：整棵外壳（导航条 / 大菜单 / 抽屉 / 页脚 / 发丝线）
     都读 --shell-*，所以只要在最外层套上 .theme-<app>，导航和页脚就跟着换色。
     主站页面不套任何类 → 用 index.css :root 里的黄色默认值。 */
  const clean = pathname.replace(/^\/zh/, "") || "/";
  const shell = SHELL_BY_PATH[matchShell(clean)] || "";

  return (
    <LangContext.Provider value={lang}>
      <div className={shell}>
      <Sprite />
      <a className="skip-link" href="#main">
        {t(lang, "nav.skip")}
      </a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/works" element={<Works />} />
          <Route path="/about" element={<About />} />
          <Route path="/hearai" element={<HearAi />} />
          <Route path="/byc" element={<Byc />} />
          <Route path="/zh" element={<Home />} />
          <Route path="/zh/works" element={<Works />} />
          <Route path="/zh/about" element={<About />} />
          <Route path="/zh/hearai" element={<HearAi />} />
          <Route path="/zh/byc" element={<Byc />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      </div>
    </LangContext.Provider>
  );
}
