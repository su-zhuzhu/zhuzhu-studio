import { useSearchParams } from 'react-router-dom';
import { useLang } from '../hooks/useLang';
import { t } from '../lib/i18n';
import PROJECTS from '../data/projects';
import WorkCard from '../components/WorkCard';

export default function Works() {
  const lang = useLang();
  const [sp, setSp] = useSearchParams();
  const cat = ['ai', 'game', 'tool'].includes(sp.get('cat')) ? sp.get('cat') : 'all';
  const list = PROJECTS
    .filter((p) => cat === 'all' || p.category === cat)
    .sort((a, b) => a.order - b.order);

  return (
    <section className="container-zz pb-6 pt-10 md:pt-14" aria-labelledby="works-title">
      <h1 id="works-title" className="text-[clamp(2rem,5.5vw,3.4rem)]">{t(lang, 'works.title')}</h1>
      <p className="max-w-[52ch] opacity-85">{t(lang, 'works.sub')}</p>

      <div className="mb-8 mt-6 flex flex-wrap gap-3" role="group" aria-label={t(lang, 'works.title')}>
        {['all', 'ai', 'game', 'tool'].map((k) => (
          <button key={k} className="chip" aria-pressed={cat === k}
                  onClick={() => {
                    if (k === 'all') setSp({});
                    else setSp({ cat: k });
                  }}>
            {t(lang, 'works.f.' + k)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => <WorkCard key={p.slug} p={p} i={i % 3}/>)}
      </div>
    </section>
  );
}
