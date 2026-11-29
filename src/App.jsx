import { Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Sprite from "./components/Sprite";
import {
  LangContext,
  LANGS,
  langFromPath,
  stripLang,
  pathFor,
} from "./hooks/useLang";
import useRouteMeta from "./hooks/useRouteMeta";
import { t } from "./lib/i18n";
import About from "./pages/About";
import Byc from "./pages/Byc";
import HearAi from "./pages/HearAi";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

/* 路由 = LANGS × PAGES 自动展开，不必为每种语言手写一遍；
   新增语言只需在 hooks/useLang 的 LANGS 里加一行 + data/i18n 加一个词典。 */
const PAGES = [
  { path: "/", el: <Home /> },
  { path: "/about", el: <About /> },
  { path: "/hearai", el: <HearAi /> },
  { path: "/byc", el: <Byc /> },
];

/* 应用页 → 主题类：外壳（导航条 / 大菜单 / 抽屉 / 页脚）整块跟着页面换色 */
const SHELL = { "/hearai": "theme-hearai", "/byc": "theme-byc" };

export default function App() {
  const { pathname } = useLocation();
  const lang = langFromPath(pathname);
  useRouteMeta(lang, pathname);

  const clean = stripLang(pathname);
  const shellKey = Object.keys(SHELL).find((p) => clean.startsWith(p));

  return (
    <LangContext.Provider value={lang}>
      <div className={shellKey ? SHELL[shellKey] : ""}>
        <Sprite />
        <a className="skip-link" href="#main">
          {t(lang, "nav.skip")}
        </a>
        <Header />
        <main id="main">
          <Routes>
            {LANGS.flatMap((l) =>
              PAGES.map((p) => (
                <Route
                  key={l.code + p.path}
                  path={pathFor(l.code, p.path)}
                  element={p.el}
                />
              )),
            )}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </LangContext.Provider>
  );
}
