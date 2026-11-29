import { Link } from 'react-router-dom';
import { useLang, pathFor } from '../hooks/useLang';
import { t } from '../lib/i18n';
import Cat from '../components/Cat';

export default function NotFound() {
  const lang = useLang();
  return (
    /* 撑满一屏：减掉导航条高度（--nav-bar），页脚正好接在视口底部，不留大片空白。
       注意 App 里已经有一层 <main id="main">，这里用 section，别再套一个 main */
    <section
      aria-labelledby="nf-title"
      className="container-zz grid min-h-[calc(100svh-var(--nav-bar))] place-items-center py-12 text-center md:py-16"
    >
      <div>
        <Cat className="mx-auto mb-5 w-[min(240px,56vw)]"/>
        <h1 id="nf-title" className="text-[clamp(2rem,5.5vw,3.4rem)]">{t(lang, 'misc.nfTitle')}</h1>
        <p className="mb-6 opacity-80">{t(lang, 'misc.nfSub')}</p>
        <Link to={pathFor(lang, '/')} className="btn btn-primary">{t(lang, 'misc.backHome')}</Link>
      </div>
    </section>
  );
}
