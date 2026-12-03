export const ICONS = {
  github: <path fill="currentColor" stroke="none" d="M12 2A10 10 0 0 0 8.84 21.5c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/>,
  x: <path fill="currentColor" stroke="none" d="M17.9 3H21l-6.86 7.83L21.8 21h-6.3l-4.93-6.43L4.9 21H1.8l7.34-8.38L2.5 3h6.44l4.45 5.88L17.9 3Zm-1.1 16.2h1.72L7.4 4.7H5.55l11.25 14.5Z"/>,
  instagram: <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.2" cy="6.8" r="1.15" fill="currentColor" stroke="none"/></g>,
  discord: <path fill="currentColor" stroke="none" d="M19.3 5.6C17.6 4.8 15.8 4.3 14 4.1c-.3.6-.6 1.3-.9 1.8-1.6-.2-3.2-.2-4.8 0-.3-.5-.6-1.2-.8-1.8-1.9.3-3.7.8-5.3 1.6C.4 9.3-.3 13 .1 16.6c1.9 1.4 4.1 2.3 6.4 2.8.5-.7 1-1.5 1.4-2.3-.8-.3-1.5-.6-2.2-1.1.2-.1.3-.2.5-.4 3.3 1.5 7.1 1.5 10.4 0 .1.2.3.3.5.4-.7.5-1.4.8-2.2 1.1.4.8.9 1.6 1.4 2.3 2.3-.5 4.5-1.4 6.4-2.9.4-4.1-.6-7.7-2.9-10.9ZM7.2 14.5c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.9.9 1.8 2c0 1.1-.8 2-1.8 2Zm6.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.9.9 1.8 2c0 1.1-.8 2-1.8 2Z"/>,
  bilibili: <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3.2" y="6.8" width="17.6" height="13.2" rx="3.2"/><path d="M7.2 3.2l2.6 3.1M16.8 3.2l-2.6 3.1" strokeLinecap="round"/><path d="M9.2 11.8v1.8M14.8 11.8v1.8" strokeWidth="2.4" strokeLinecap="round"/></g>,
  xiaohongshu: <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="2.8" y="2.8" width="18.4" height="18.4" rx="5.2"/><text x="12" y="15.9" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor" stroke="none" style={{ fontFamily: 'inherit' }}>红</text></g>,
  globe: <g fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><path d="M3.5 9h17M3.5 15h17" strokeLinecap="round"/><path d="M12 3c3.2 3 3.2 15 0 18c-3.2-3-3.2-15 0-18Z"/></g>
};

export const Icon = ({ name, size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">{ICONS[name]}</svg>
);
