import { useEffect } from 'react';
import DICT from '../data/i18n';
import SITE from '../data/site';
import { LANGS, stripLang, htmlLang, pathFor } from './useLang';

/* 按 语言+路由 更新 title / description / canonical / hreflang / html lang。
 * 语言列表与前缀都来自 hooks/useLang 的 LANGS，加一种语言这里不用改。 */
export default function useRouteMeta(lang, pathname) {
  useEffect(() => {
    document.documentElement.lang = htmlLang(lang);

    const clean = stripLang(pathname) || '/';
    const pageKey = clean === '/' ? 'index'
      : clean.includes('works') ? 'works'
      : clean.includes('about') ? 'about'
      : clean.includes('hearai') ? 'hearai'
      : clean.includes('byc') ? 'byc' : '404';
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

    /* 同一页面在每种语言下的绝对地址 */
    const url = (code) => {
      const p = pathFor(code, clean);
      return SITE.base + (p === '/' ? '/' : p);
    };
    set('link[rel="canonical"]', 'href', url(lang));
    LANGS.forEach((l) =>
      set(`link[rel="alternate"][hreflang="${l.html}"]`, 'href', url(l.code)),
    );
    set('link[rel="alternate"][hreflang="x-default"]', 'href', url('en'));
  }, [lang, pathname]);
}
