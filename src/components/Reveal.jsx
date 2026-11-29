import { useEffect, useRef } from 'react';
import { reducedMotion } from '../lib/i18n';

export default function Reveal({ children, i = 0, className = '', as: Tag = 'div', ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window) || reducedMotion()) {
      el.classList.add('in');
      return;
    }
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} {...rest} className={`reveal ${className}`} style={{ '--i': i }}>
      {children}
    </Tag>
  );
}
