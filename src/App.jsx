import { Routes, Route, useLocation } from 'react-router-dom';
import { LangContext, pathFor } from './hooks/useLang';
import useRouteMeta from './hooks/useRouteMeta';
import { t } from './lib/i18n';
import { Link } from 'react-router-dom';
import Sprite from './components/Sprite';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Works from './pages/Works';
import About from './pages/About';
import NotFound from './pages/NotFound';

export default function App() {
  const { pathname } = useLocation();
  const lang = pathname.startsWith('/zh') ? 'zh' : 'en';
  useRouteMeta(lang, pathname);

  return (
    <LangContext.Provider value={lang}>
      <Sprite/>
      <a className="skip-link" href="#main">{t(lang, 'nav.skip')}</a>
      <Header/>
      <main id="main">
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/works" element={<Works/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/zh" element={<Home/>}/>
          <Route path="/zh/works" element={<Works/>}/>
          <Route path="/zh/about" element={<About/>}/>
          <Route path="*" element={<NotFound/>}/>
        </Routes>
      </main>
      <Footer/>
    </LangContext.Provider>
  );
}
