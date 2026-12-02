import DICT from '../data/i18n';

const walk = (obj, dotted) =>
  dotted.split('.').reduce((c, k) => (c == null || typeof c !== 'object' ? undefined : c[k]), obj);

export function t(lang, key) {
  for (const code of [lang, 'en', 'zh']) {
    const v = walk(DICT[code], key);
    if (typeof v === 'string') return v;
  }
  return key;
}

const FIELD = { en: 'en', zh: 'zh', 'zh-Hant': 'zhHant' };

export function pick(lang, obj) {
  if (obj && typeof obj === 'object' && ('zh' in obj || 'en' in obj)) {
    const key = FIELD[lang] || 'en';
    if (obj[key] != null) return obj[key];
    if (key === 'zhHant' && obj.zh != null) return obj.zh;
    return obj.en != null ? obj.en : obj.zh;
  }
  return obj;
}

export const reducedMotion = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
