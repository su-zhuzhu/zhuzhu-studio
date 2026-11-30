import DICT from '../data/i18n';

const walk = (obj, dotted) =>
  dotted.split('.').reduce((c, k) => (c == null || typeof c !== 'object' ? undefined : c[k]), obj);

/* t('hero.title')：当前语言 → 英文（默认语言，判不出浏览器语言时就是它）
   → 简体（作者基准，万一英文漏键也不至于把键名印到屏幕上）→ 回退键名 */
export function t(lang, key) {
  for (const code of [lang, 'en', 'zh']) {
    const v = walk(DICT[code], key);
    if (typeof v === 'string') return v;
  }
  return key;
}

/* 数据文件里的多语对象：projects.js / nav.js 用 zhHant 这样的标识符安全键名，
   语言代码（'zh-Hant'）到这里映射一次。回退顺序和 t() 一致，
   只是繁中漏写时先退简体（同为汉字，比跳英文顺眼） */
const FIELD = { en: 'en', zh: 'zh', 'zh-Hant': 'zhHant' };

/* pick({zh,zhHant,en}) 多语对象 */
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
