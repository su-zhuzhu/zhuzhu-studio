import { useLang } from '../hooks/useLang';
import { t, pick } from '../lib/i18n';
import Reveal from './Reveal';
import { Paw } from './Sprite';

const repoName = (u) => String(u).replace(/\/+$/, '').split('/').pop();

const thumbBg = {
  ai: 'from-brand to-brand-deep',
  game: 'from-[#FFD9A8] to-pinky',
  tool: 'from-brand-soft to-brand'
};

export default function WorkCard({ p, i = 0 }) {
  const lang = useLang();
  const hi = pick(lang, p.highlights) || [];
  return (
    <Reveal i={i} className="sticker flex flex-col overflow-hidden transition-transform hover:-translate-x-[3px] hover:-translate-y-[3px] hover:!shadow-[var(--shadow-pop-hover)]">
      <a href={p.repo} target="_blank" rel="noopener noreferrer"
         className="flex flex-1 flex-col no-underline text-ink hover:no-underline"
         aria-label={pick(lang, p.name) + ' — GitHub'}>
        <span className={`relative flex h-[150px] items-center justify-center overflow-hidden border-b-[3px] border-ink bg-gradient-to-br ${thumbBg[p.category]}`}>
          {p.thumb
            ? <img className="absolute inset-0 h-full w-full object-cover" src={p.thumb} alt="" loading="lazy"/>
            : <span className="text-[64px] leading-none transition-transform group-hover:rotate-[-6deg]" aria-hidden="true">{p.emoji}</span>}
          <Paw className="absolute bottom-2.5 right-3 h-[30px] w-[30px] opacity-25 text-ink"/>
        </span>
        <h3 className="mx-5 mt-4 mb-1 text-[1.15rem] font-extrabold">{pick(lang, p.name)}</h3>
        <p className="mx-5 mb-2 font-bold">{pick(lang, p.tagline)}</p>
        <p className="mx-5 mb-3 text-[.92rem] leading-relaxed opacity-88">{pick(lang, p.desc)}</p>
        {hi.length > 0 && (
          <ul className="mx-5 mb-2.5 flex flex-wrap gap-1.5 p-0 list-none">
            {hi.map((h) => (
              <li key={h} className="rounded-[10px] border-2 border-ink bg-brand-soft px-2 py-0.5 text-[.78rem] font-bold">{h}</li>
            ))}
          </ul>
        )}
        <div className="mt-auto px-5 pb-3.5">
          {(p.tech || []).map((x) => <span key={x} className="tag">{x}</span>)}
        </div>
      </a>
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-t-[3px] border-dashed border-ink px-5 py-2.5 text-[.8rem]">
        <span className="font-extrabold">{p.status === 'archived' ? '📦 ' : '🟢 '}{t(lang, p.status === 'archived' ? 'works.archived' : 'works.active')}</span>
        {p.extra?.length > 0 && (
          <span className="flex flex-wrap gap-2">
            <span className="opacity-70">{t(lang, 'works.moreRepos')}:</span>
            {p.extra.map((u) => (
              <a key={u} href={u} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-2">{repoName(u)}</a>
            ))}
          </span>
        )}
      </div>
    </Reveal>
  );
}
