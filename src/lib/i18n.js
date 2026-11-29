import DICT from '../data/i18n';

/* t('hero.title')：当前语言 → 回退 zh → 回退键名 */
export function t(lang, key) {
  const walk = (obj, dotted) =>
    dotted.split('.').reduce((c, k) => (c == null || typeof c !== 'object' ? undefined : c[k]), obj);
  let v = walk(DICT[lang], key);
  if (typeof v !== 'string') v = walk(DICT.zh, key);
  return typeof v === 'string' ? v : key;
}

/* pick({zh,en}) 双语对象 */
export function pick(lang, obj) {
  if (obj && typeof obj === 'object' && ('zh' in obj || 'en' in obj)) {
    return obj[lang] != null ? obj[lang] : obj.zh;
  }
  return obj;
}

export const reducedMotion = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
