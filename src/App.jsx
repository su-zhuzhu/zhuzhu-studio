import { useMemo, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Sprite from "./components/Sprite";
import { LangContext, detectLang, storeLang } from "./hooks/useLang";
import useRouteMeta from "./hooks/useRouteMeta";
import About from "./pages/About";
import Byc from "./pages/Byc";
import HearAi from "./pages/HearAi";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

const PAGES = [
  { path: "/", el: <Home /> },
  { path: "/about", el: <About /> },
  { path: "/hearai", el: <HearAi /> },
  { path: "/byc", el: <Byc /> },
];

const SHELL = { "/hearai": "theme-hearai", "/byc": "theme-byc" };

export default function App() {
  const { pathname } = useLocation();
  const [lang, setLangState] = useState(detectLang);
  const ctx = useMemo(
    () => ({ lang, setLang: (code) => setLangState(storeLang(code) ?? code) }),
    [lang],
  );
  useRouteMeta(lang, pathname);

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
