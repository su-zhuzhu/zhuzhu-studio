import { useLang } from '../../hooks/useLang';
import { t } from '../../lib/i18n';

/* HearAI 的模拟屏幕（海报概念图，不是真截图），塞进 ../Phone.jsx 的外壳里用。
 * 屏里的字全部走词典 hero.screen.*，中英站各自显示自己的语言，键缺失会被 dev 告警和测试抓出来。 */
const BARS = [8, 15, 24, 12, 28, 19, 32, 16, 26, 10, 22, 30, 14, 9, 20, 27, 13];

const Caption = ({ who, text, partial = false }) => (
  <div className={`rounded-[14px] border-2 border-ink px-2.5 py-1.5 ${partial ? 'bg-brand' : 'bg-white'}`}>
    <div className="flex items-center gap-1.5 text-[9px] font-extrabold opacity-70">
      <span className="h-[7px] w-[7px] rounded-full border-2 border-ink bg-pinky"/>
      {who}
    </div>
    <p className="m-0 mt-0.5 text-[11.5px] font-bold leading-[1.35]">
      {text}
      {partial && <span aria-hidden="true" className="cover-caret ml-[2px] font-extrabold">▍</span>}
    </p>
  </div>
);

export default function HearAiCover() {
  const lang = useLang();
  const s = (k) => t(lang, 'hero.screen.' + k);

  return (
    <div className="flex h-full flex-col bg-paper px-2.5 pb-2.5 pt-[30px] text-ink">
      {/* 状态栏 */}
      <div className="flex items-center justify-between px-0.5 text-[9px] font-extrabold">
        <span>9:41</span>
        <span className="flex items-end gap-[3px]">
          <span aria-hidden="true" className="flex items-end gap-[2px]">
            <i className="block h-[4px] w-[2px] bg-ink"/><i className="block h-[6px] w-[2px] bg-ink"/><i className="block h-[8px] w-[2px] bg-ink"/>
          </span>
          <span aria-hidden="true" className="block h-[7px] w-[12px] rounded-[2px] border-[1.5px] border-ink">
            <i className="m-[1px] block h-[3px] w-[7px] bg-ink"/>
          </span>
        </span>
      </div>

      {/* app 头 */}
      <div className="mt-2 flex items-center gap-1.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-[10px] border-2 border-ink bg-brand text-[13px]">🦻</span>
        <span className="text-[13px] font-extrabold leading-none">HearAI</span>
        <span className="ml-auto flex items-center gap-1 rounded-full border-2 border-ink bg-pinky px-2 py-[1px] text-[9px] font-extrabold">
          <i aria-hidden="true" className="cover-pulse block h-[6px] w-[6px] rounded-full bg-ink"/>
          {s('live')}
        </span>
      </div>

      {/* 字幕流 */}
      <div className="mt-2.5 flex flex-col gap-2">
        <Caption who={s('speakerA')} text={s('lineA')}/>
        <Caption who={s('speakerB')} text={s('lineB')}/>
        <Caption who={s('speakerA')} text={s('partial')} partial/>
      </div>

      {/* 波形 */}
      <div aria-hidden="true" className="mt-auto flex h-[34px] items-end gap-[3px] px-0.5">
        {BARS.map((h, i) => (
          <i key={i} className="cover-bar block w-[4px] rounded-full bg-brand-deep" style={{ height: `${h}px`, animationDelay: `${i * 70}ms` }}/>
        ))}
      </div>

      {/* 底部操作条 */}
      <div className="mt-2 flex items-center gap-1.5 rounded-full border-2 border-ink bg-white py-1 pl-1 pr-2.5">
        <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-ink bg-brand text-[11px]">🎙</span>
        <span className="text-[10px] font-extrabold">{s('route')}</span>
        <span className="ml-auto whitespace-nowrap text-[9px] font-bold opacity-70">{s('latency')}</span>
      </div>
    </div>
  );
}
