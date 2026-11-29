import { useContext, createContext } from 'react';

export const LangContext = createContext('en');
export const useLang = () => useContext(LangContext);

/* 站点语言登记表：路径前缀、语言代码、切换器标签、<html lang> 一处定义到处用。
 * 新增语言 = 这里加一行 + data/i18n 加一个词典文件。
 * 路径按"文字体系"命名比按"地区"命名准确。匹配按 prefix 长度倒序，
 * 并要求整段匹配（'/zh-hant' 不会被 '/zh' 抢走）。 */
export const LANGS = [
  { code: 'en', prefix: '', label: 'English', html: 'en' },
  { code: 'zh', prefix: '/zh', label: '简体中文', html: 'zh-CN' },
  { code: 'zh-Hant', prefix: '/zh-hant', label: '繁體中文', html: 'zh-Hant' }
];

const BY_CODE = Object.fromEntries(LANGS.map((l) => [l.code, l]));
const BY_LEN = LANGS.slice().sort((a, b) => b.prefix.length - a.prefix.length);

/* URL 路径 → 语言代码（默认英文站） */
export const langFromPath = (pathname) =>
  (BY_LEN.find((l) => l.prefix && (pathname === l.prefix || pathname.startsWith(l.prefix + '/'))) || BY_CODE.en).code;

/* 去掉语言前缀，得到站内公共路径 */
export const stripLang = (pathname) => {
  const l = BY_LEN.find((x) => x.prefix && (pathname === x.prefix || pathname.startsWith(x.prefix + '/')));
  return l ? (pathname.slice(l.prefix.length) || '/') : (pathname || '/');
};

/* 站内路径 → 带该语言前缀的 href */
export const pathFor = (lang, path) => {
  const prefix = (BY_CODE[lang] || BY_CODE.en).prefix;
  if (!prefix) return path;
  return path === '/' ? prefix : prefix + path;
};

/* <html lang> 用 BCP 47：en / zh-CN / zh-Hant */
export const htmlLang = (lang) => (BY_CODE[lang] || BY_CODE.en).html;
