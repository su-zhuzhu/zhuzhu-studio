import { useEffect } from 'react';
import DICT from '../data/i18n';
import SITE from '../data/site';

/* 按 语言+路由 更新 title / description / canonical / hreflang / html lang */
export default function useRouteMeta(lang, pathname) {
  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

    const clean = pathname.replace(/^\/zh/, '') || '/';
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

    const enUrl = SITE.base + (clean === '/' ? '/' : clean);
    const zhUrl = SITE.base + (clean === '/' ? '/zh/' : '/zh' + clean);
    set('link[rel="canonical"]', 'href', lang === 'zh' ? zhUrl : enUrl);
    set('link[rel="alternate"][hreflang="en"]', 'href', enUrl);
    set('link[rel="alternate"][hreflang="zh"]', 'href', zhUrl);
    set('link[rel="alternate"][hreflang="x-default"]', 'href', enUrl);
  }, [lang, pathname]);
}
