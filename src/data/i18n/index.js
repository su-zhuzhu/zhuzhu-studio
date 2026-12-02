import zh from './zh';
import zhHant from './zh-Hant';
import en from './en';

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
