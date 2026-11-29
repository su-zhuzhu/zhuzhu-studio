import { reducedMotion } from './i18n';

/* 点击猫咪：气泡"喵~" + 3 枚掉落爪印（reduced-motion 下只出气泡） */
export function meowAt(x, y, text) {
  const b = document.createElement('span');
  b.className = 'meow-bubble';
  b.setAttribute('role', 'status');
  b.textContent = text;
  b.style.left = (x - 12) + 'px';
  b.style.top = (y - 28) + 'px';
  document.body.appendChild(b);
  setTimeout(() => b.remove(), 950);

  if (reducedMotion()) return;
  for (let i = 0; i < 3; i++) {
    const w = document.createElement('span');
    w.className = 'paw-drop';
    w.innerHTML = '<svg viewBox="0 0 40 40" style="width:100%;height:100%;fill:currentColor"><use href="#zz-paw"></use></svg>';
    w.style.left = (x + (Math.random() * 120 - 60)) + 'px';
    w.style.top = (y - 10) + 'px';
    w.style.setProperty('--fall-x', (Math.random() * 60 - 30) + 'px');
    w.style.setProperty('--fall-r', (Math.random() * 80 - 40) + 'deg');
    document.body.appendChild(w);
    setTimeout(() => w.remove(), 1400);
  }
}
