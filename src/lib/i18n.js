import DICT from '../data/i18n';

/* t('hero.title')：当前语言 → 回退 zh → 回退键名 */
export function t(lang, key) {
  const walk = (obj, dotted) =>
    dotted.split('.').reduce((c, k) => (c == null || typeof c !== 'object' ? undefined : c[k]), obj);
  let v = walk(DICT[lang], key);
  if (typeof v !== 'string') v = walk(DICT.zh, key);
  return typeof v === 'string' ? v : key;
}

/* 数据文件里的多语对象：projects.js / nav.js 用 zhHant 这样的标识符安全键名，
   语言代码（'zh-Hant'）到这里映射一次；没有对应语言就回退简体，再回退英文 */
const FIELD = { en: 'en', zh: 'zh', 'zh-Hant': 'zhHant' };

/* pick({zh,zhHant,en}) 多语对象 */
export function pick(lang, obj) {
  if (obj && typeof obj === 'object' && ('zh' in obj || 'en' in obj)) {
    const key = FIELD[lang] || 'zh';
    if (obj[key] != null) return obj[key];
    return obj.zh != null ? obj.zh : obj.en;
  }
  return obj;
}

export const reducedMotion = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
