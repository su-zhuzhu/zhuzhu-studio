/* zhuzhu studio — 文案入口
 * 每种语言一个文件：./zh.js（简体，基准）、./zh-Hant.js（繁体）、./en.js（英文）。
 * 一种语言一个文件，别把两种语言写在一起。
 * 这里只做聚合 + 开发环境的键名对齐检查：以 zh 为基准，谁缺键就在控制台点名谁。
 */
import zh from './zh';
import zhHant from './zh-Hant';
import en from './en';

/* 收集叶子键路径，如 'hero.ctaDownload' */
const leafKeys = (obj, prefix = '', out = []) => {
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k;
    typeof v === 'object' && v !== null ? leafKeys(v, path, out) : out.push(path);
  }
  return out;
};

const DICT = { zh, 'zh-Hant': zhHant, en };

if (import.meta.env?.DEV) {
  const base = leafKeys(zh);
  for (const [code, dict] of Object.entries(DICT)) {
    if (code === 'zh') continue;
    const keys = leafKeys(dict);
    const missing = base.filter((k) => !keys.includes(k));
    const extra = keys.filter((k) => !base.includes(k));
    if (missing.length) console.warn(`[i18n] ${code} 缺少的键：`, missing.join(', '));
    if (extra.length) console.warn(`[i18n] ${code} 多出的键（zh 已删）：`, extra.join(', '));
  }
}

export default DICT;
