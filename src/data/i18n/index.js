/* zhuzhu studio — 文案入口
 * 中文在 ./zh.js，英文在 ./en.js —— 一种语言一个文件，别把两边写在一起。
 * 这里只做聚合，外加开发环境下的一次键名对齐检查（漏译会在控制台直接点名）。
 */
import zh from './zh';
import en from './en';

export { zh, en };

/* 收集叶子键路径，如 'hero.ctaWorks' */
const leafKeys = (obj, prefix = '', out = []) => {
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k;
    typeof v === 'object' && v !== null ? leafKeys(v, path, out) : out.push(path);
  }
  return out;
};

if (import.meta.env?.DEV) {
  const missing = leafKeys(zh).filter(k => !leafKeys(en).includes(k));
  if (missing.length) console.warn('[i18n] en 缺少的键：', missing.join(', '));
}

export default { zh, en };
