import { useRef } from 'react';
import { useLang } from '../hooks/useLang';
import { t } from '../lib/i18n';
import { meowAt } from '../lib/meow';

/* 可点击的吉祥物（logo.svg）：跳一下 + 喵~ */
export default function Cat({ className = '', decorative = false, altKey = 'hero.catAlt', ...rest }) {
  const lang = useLang();
  const ref = useRef(null);
  return (
    <img
      ref={ref}
      src="/logo.svg"
      className={`cursor-pointer ${className}`}
      alt={decorative ? '' : t(lang, altKey)}
      aria-hidden={decorative || undefined}
      onClick={(e) => {
        const el = ref.current;
        el.classList.remove('cat-jump-anim');
        void el.offsetWidth;
        el.classList.add('cat-jump-anim');
        meowAt(e.clientX, e.clientY, t(lang, 'misc.meow'));
      }}
      {...rest}
    />
  );
}
