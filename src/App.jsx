import { useMemo, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Sprite from "./components/Sprite";
import { LangContext, detectLang, storeLang } from "./hooks/useLang";
import useRouteMeta from "./hooks/useRouteMeta";
import { t } from "./lib/i18n";
import About from "./pages/About";
import Byc from "./pages/Byc";
import HearAi from "./pages/HearAi";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

/* 语言不再进 URL，所以路由就是一张表，不用 × 语言展开；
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
  /* 首屏定一次语言（记住的选择 → 浏览器语言 → 英文），之后切换只改状态 + 写回存储，
     URL 不动，所以换语言不会重挂载页面、导航条动画不闪 */
  const [lang, setLangState] = useState(detectLang);
  const ctx = useMemo(
    () => ({ lang, setLang: (code) => setLangState(storeLang(code) ?? code) }),
    [lang],
  );
  useRouteMeta(lang, pathname);

  /* 老的多语言 URL 兼容：/zh、/zh-hant 前缀已被搜索引擎收录过，OSS 上做不了 nginx 那种
     301，就在这里同路径剥掉前缀重定向， visitor 不会掉进猫咪 404。
     语言本身与 URL 无关（useLang 按浏览器语言 + 记住的选择判定）。 */
  const legacy = pathname.match(/^\/zh(?:-hant)?(\/.*)?$/);
  if (legacy) return <Navigate to={legacy[1] || "/"} replace />;

  const shellKey = Object.keys(SHELL).find((p) => pathname.startsWith(p));

  return (
    <LangContext.Provider value={ctx}>
      <div className={shellKey ? SHELL[shellKey] : ""}>
        <Sprite />
        <Header />
        <main id="main">
          <Routes>
            {PAGES.map((p) => (
              <Route key={p.path} path={p.path} element={p.el} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </LangContext.Provider>
  );
}
