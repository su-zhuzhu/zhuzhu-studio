/* 产品屏幕的概念图（只画画面本身，手机外壳用 ../Phone）。
 * 新产品：加 XxxCover.jsx 并从这里的默认对象里登记一行 slug → 组件，
 * 调用方（如 Home 的大海报）就能按 slug 取图，外壳完全复用。
 * 屏里的文字一律走词典 t(lang, '…')，不要写死中英文。 */
import HearAiCover from './HearAiCover';

export { HearAiCover };

export default { hearai: HearAiCover };
