import { useEffect, useMemo, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { reducedMotion } from "./lib/i18n";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Sprite from "./components/Sprite";
import { LangContext, detectLang, storeLang } from "./hooks/useLang";
import useRouteMeta from "./hooks/useRouteMeta";
import About from "./pages/About";
import Byc from "./pages/Byc";
import HearAi from "./pages/HearAi";
import Home from "./pages/Home";
import McFSD from "./pages/McFSD";
import NotFound from "./pages/NotFound";

const PAGES = [
  { path: "/", el: <Home /> },
  { path: "/about", el: <About /> },
  { path: "/hearai", el: <HearAi /> },
  { path: "/byc", el: <Byc /> },
  { path: "/mcfsd", el: <McFSD /> },
];

const SHELL = { "/hearai": "theme-hearai", "/byc": "theme-byc", "/mcfsd": "theme-mcfsd" };

export default function App() {
  const { pathname, hash } = useLocation();
  const [lang, setLangState] = useState(detectLang);
  const ctx = useMemo(
    () => ({ lang, setLang: (code) => setLangState(storeLang(code) ?? code) }),
    [lang],
  );
  useRouteMeta(lang, pathname);

  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  useEffect(() => {
    if (!hash) return undefined;
    let raf = 0;
    let tries = 0;
    const go = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView({
          behavior: reducedMotion() ? "auto" : "smooth",
          block: "start",
        });
      } else if (tries++ < 10) {
        raf = requestAnimationFrame(go);
      }
    };
    raf = requestAnimationFrame(go);
    return () => cancelAnimationFrame(raf);
  }, [pathname, hash]);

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
