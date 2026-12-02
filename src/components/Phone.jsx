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

      <div className="absolute inset-[12px] flex flex-col overflow-hidden rounded-[31px]">
        {children}
      </div>
    </div>
  );
}
