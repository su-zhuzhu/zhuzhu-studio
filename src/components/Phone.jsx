/* 通用手机外壳：竖放、默认向右倾 8°，只负责机身/按键/灵动岛，屏幕内容用 children 传进来。
 * 屏幕里画什么（各产品的概念图）见 components/covers/ —— 换产品不用动这个文件。
 *
 * 倾斜写在机身元素上，浮动动画由调用方的外层 wrapper 负责（两个 transform 不能落在同一层，
 * 否则动画会把 rotate 整条覆盖掉，手机突然站直）。
 * 整体 role="img" + aria-label：它是插画不是界面，所以内部一律 div/span，别放 a/button。
 * 同理加 select-none——假屏幕里的字被鼠标一拖就选中，观感立刻穿帮（user-select 会继承，只在根上写一次）。
 */
export default function Phone({ children, label, tilt = 8, className = "" }) {
  return (
    <div
      data-phone
      role="img"
      aria-label={label}
      className={`relative select-none aspect-[9/18.5] w-[min(210px,72vw)] shrink-0 ${className}`}
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      {/* 侧边按键 */}
      <div
        aria-hidden="true"
        className="absolute -left-[6px] top-[17%] h-[30px] w-[6px] rounded-l-[3px] bg-ink"
      />
      <div
        aria-hidden="true"
        className="absolute -left-[6px] top-[26%] h-[30px] w-[6px] rounded-l-[3px] bg-ink"
      />
      <div
        aria-hidden="true"
        className="absolute -left-[6px] top-[35%] h-[30px] w-[6px] rounded-l-[3px] bg-ink"
      />
      <div
        aria-hidden="true"
        className="absolute -right-[6px] top-[22%] h-[54px] w-[6px] rounded-r-[3px] bg-ink"
      />

      {/* 机身 + 硬阴影，和站内贴纸语言一致 */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[42px] border-[3px] border-ink bg-white shadow-[var(--shadow-pop-hover)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-[10px] overflow-hidden rounded-[33px] border-2 border-ink bg-paper"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[19px] h-[17px] w-[62px] -translate-x-1/2 rounded-full bg-ink"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[8px] left-1/2 h-[4px] w-[86px] -translate-x-1/2 rounded-full bg-ink/65"
      />

      {/* 屏幕内容层（与屏幕同 inset，压在描边之上） */}
      <div className="absolute inset-[12px] flex flex-col overflow-hidden rounded-[31px]">
        {children}
      </div>
    </div>
  );
}
