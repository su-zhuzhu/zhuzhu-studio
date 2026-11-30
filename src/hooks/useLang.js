import { createContext, useContext } from 'react';
import SITE from '../data/site';

/* 语言不再进 URL（不分域名、不分路径前缀）：
 *   记住的选择（cookie → localStorage） → 浏览器语言 → 默认英文
 * 加一种语言 = 这里加一行 + data/i18n 加一个词典文件，路由不用动。 */
export const DEFAULT_LANG = 'en';

export const LANGS = [
  { code: 'en', label: 'English', html: 'en' },
  { code: 'zh', label: '简体中文', html: 'zh-CN' },
  { code: 'zh-Hant', label: '繁體中文', html: 'zh-Hant' }
];

const BY_CODE = Object.fromEntries(LANGS.map((l) => [l.code, l]));
const isCode = (v) => Object.prototype.hasOwnProperty.call(BY_CODE, v);

/* <html lang> 用 BCP 47：en / zh-CN / zh-Hant */
export const htmlLang = (lang) => (BY_CODE[lang] || BY_CODE[DEFAULT_LANG]).html;

/* 浏览器语言标签 → 站点语言代码。
 * 按 navigator.languages 的顺序取第一个认得出来的；
 * zh 按"文字体系"分流：TW / HK / MO / 显式 Hant 走繁中，其余（含裸 zh、zh-CN）走简中；
 * 剩下的一切（en、ja、认不出）都落到默认英文。 */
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

/* 记住的选择：cookie 优先（.zhuzhu.website 上三个子域共用），localStorage 兜底
 * （file:// 打开、隐私模式、cookie 被禁时至少本站还认）。 */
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
    /* 拿不到 cookie 就当没存过 */
  }
  try {
    const v = localStorage.getItem(SITE.storageKey);
    if (isCode(v)) return v;
  } catch {
    /* 同上 */
  }
  return null;
}

/* 根域 cookie 只在"当前主机确实是它的子域"时才写，否则浏览器会直接丢掉这条 cookie
 * （localhost 上写 Domain=.zhuzhu.website 就是白写），退回主机名自己的 cookie。 */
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
    /* 继续试 localStorage */
  }
  try {
    localStorage.setItem(SITE.storageKey, code);
  } catch {
    /* 两处都写不进也不影响本次会话，语言状态在 React 里 */
  }
  return code;
}

/* 首屏定语言：先读用户上次选的，再读浏览器语言，都不认就英文 */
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

/* 组件里取语言代码（老写法不变）；要改语言用 useSetLang */
export const useLang = () => useContext(LangContext).lang;
export const useSetLang = () => useContext(LangContext).setLang;
