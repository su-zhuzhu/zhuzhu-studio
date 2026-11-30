import { useEffect } from 'react';
import DICT from '../data/i18n';
import SITE from '../data/site';
import { htmlLang } from './useLang';

/* 按 语言+路由 更新 title / description / canonical / html lang。
 * 语言不再进 URL，所以没有 /zh 前缀要拆，hreflang 那一套也一起去掉了
 * （同一个 URL 不会因语言不同而给出不同内容，写了反而是错）。 */
export default function useRouteMeta(lang, pathname) {
  useEffect(() => {
    document.documentElement.lang = htmlLang(lang);

    const path = pathname || '/';
    const pageKey = path === '/' ? 'index'
      : path.includes('works') ? 'works'
      : path.includes('about') ? 'about'
      : path.includes('hearai') ? 'hearai'
      : path.includes('byc') ? 'byc' : '404';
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
    /* 整站一个域名，canonical 就是 base + 路径；语言不进 URL，所以没有前缀要处理 */
    const abs = SITE.base + (path === '/' ? '/' : path);
    set('meta[property="og:url"]', 'content', abs);
    set('link[rel="canonical"]', 'href', abs);
  }, [lang, pathname]);
}
