import { useEffect } from 'react';
import DICT from '../data/i18n';
import SITE from '../data/site';
import { htmlLang } from './useLang';

export default function useRouteMeta(lang, pathname) {
  useEffect(() => {
    document.documentElement.lang = htmlLang(lang);

    const path = pathname || '/';
    const pageKey = path === '/' ? 'index'
      : path.includes('about') ? 'about'
      : path.includes('hearai') ? 'hearai'
      : path.includes('byc') ? 'byc'
      : path.includes('mcfsd') ? 'mcfsd' : '404';
    const m = ((DICT[lang] || {}).meta || {})[pageKey] || {};
    if (m.title) document.title = m.title;

    const set = (sel, attr, val) => {
      if (!val) return;
      const el = document.querySelector(sel);
      if (el) el.setAttribute(attr, val);
    };
    set('meta[name="description"]', 'content', m.desc);
    set('meta[property="og:title"]', 'content', m.title);
    set('meta[property="og:description"]', 'content', m.desc);
    const abs = SITE.base + (path === '/' ? '/' : path);
    set('meta[property="og:url"]', 'content', abs);
    set('link[rel="canonical"]', 'href', abs);
  }, [lang, pathname]);
}
