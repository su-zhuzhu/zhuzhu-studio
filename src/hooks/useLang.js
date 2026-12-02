import { createContext, useContext } from 'react';
import SITE from '../data/site';

export const DEFAULT_LANG = 'en';

export const LANGS = [
  { code: 'en', label: 'English', html: 'en' },
  { code: 'zh', label: '简体中文', html: 'zh-CN' },
  { code: 'zh-Hant', label: '繁體中文', html: 'zh-Hant' }
];

const BY_CODE = Object.fromEntries(LANGS.map((l) => [l.code, l]));
const isCode = (v) => Object.prototype.hasOwnProperty.call(BY_CODE, v);

export const htmlLang = (lang) => (BY_CODE[lang] || BY_CODE[DEFAULT_LANG]).html;

export function langFromNavigator(languages) {
  const list = [languages].flat().filter(Boolean);
  for (const raw of list) {
    const tag = String(raw).toLowerCase().replace(/_/g, '-');
    const base = tag.split('-')[0];
    if (base === 'zh') {
      return /-(tw|hk|mo|hant)/.test(tag) ? 'zh-Hant' : 'zh';
    }
    if (base === 'en') return 'en';
  }
  return DEFAULT_LANG;
}

export function readStoredLang() {
  try {
    const jar = (typeof document !== 'undefined' && document.cookie) || '';
    for (const kv of jar.split(';')) {
      const [k, ...rest] = kv.trim().split('=');
      if (k === SITE.cookieKey && rest.length) {
        const v = decodeURIComponent(rest.join('='));
        if (isCode(v)) return v;
      }
    }
  } catch {
    /* cookie 读不到就当没存过 */
  }
  try {
    const v = localStorage.getItem(SITE.storageKey);
    if (isCode(v)) return v;
  } catch {
    /* localStorage 同样不可用 */
  }
  return null;
}

const cookieDomainAttr = () => {
  const want = SITE.cookieDomain || '';
  const host = (typeof location !== 'undefined' && location.hostname) || '';
  const root = want.replace(/^\./, '');
  return host === root || host.endsWith('.' + root) ? '; Domain=' + want : '';
};

export function storeLang(code) {
  if (!isCode(code)) return null;
  try {
    const secure =
      typeof location !== 'undefined' && location.protocol === 'https:' ? '; Secure' : '';
    document.cookie =
      `${SITE.cookieKey}=${encodeURIComponent(code)}; Path=/; Max-Age=${60 * 60 * 24 * 365}` +
      `${cookieDomainAttr()}${secure}; SameSite=Lax`;
  } catch {
    /* 继续写 localStorage */
  }
  try {
    localStorage.setItem(SITE.storageKey, code);
  } catch {
    /* 两处都写不进也不影响本次会话 */
  }
  return code;
}

export function detectLang(languages) {
  return (
    readStoredLang() ||
    langFromNavigator(
      languages ??
        (typeof navigator !== 'undefined'
          ? navigator.languages || [navigator.language]
          : [])
    )
  );
}

export const LangContext = createContext({ lang: DEFAULT_LANG, setLang: (c) => c });

export const useLang = () => useContext(LangContext).lang;
export const useSetLang = () => useContext(LangContext).setLang;
