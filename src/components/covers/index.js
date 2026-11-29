/* 产品屏幕的概念图（只画画面本身，手机外壳用 ../Phone）。
 * 新产品：加 XxxCover.jsx 并在下面加一行具名导出，调用方按需 import，外壳完全复用。
 * 屏里的文字一律走词典 t(lang, '…')，不要写死中英文。 */
export { default as HearAiCover } from './HearAiCover';
