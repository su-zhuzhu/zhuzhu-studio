import { useContext, createContext } from 'react';

export const LangContext = createContext('en');
export const useLang = () => useContext(LangContext);

/* 路由前缀：/zh 为中文站（将来网关子域只需 rewrite，路径不变） */
export const pathFor = (lang, path) =>
  lang === 'zh' ? (path === '/' ? '/zh' : '/zh' + path) : path;
