'use client';
import { useEffect, useRef, useState } from 'react';
const CHAPTERS=[['s1','快速开始'],['s2','核心概念'],['s3','进阶用法'],['s4','常见问题']];
export default function Scrollspy({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState('s1');
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { const root = ref.current; if (!root) return;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: '-30% 0px -60% 0px' });
    root.querySelectorAll('section[id]').forEach(s => io.observe(s));
    return () => io.disconnect(); }, []);
  return (<>
    <style>{`.fx-spy{display:grid;grid-template-columns:220px 1fr;gap:44px;max-width:980px;margin:0 auto;padding:48px 24px 80px}
      .fx-spy nav{position:sticky;top:48px;align-self:start}
      .fx-spy nav a{display:block;padding:9px 14px;border-left:2px solid #263350;color:#93a2bd;text-decoration:none;
        border-radius:0 10px 10px 0;transition:color .25s,background .25s,border-color .25s}
      .fx-spy nav a.on{color:#fff;border-left-color:#6f9bff;background:linear-gradient(90deg,rgba(79,124,255,.18),transparent)}
      .fx-spy section{padding:0 0 56px;scroll-margin-top:40px}
      @media (max-width:720px){.fx-spy{grid-template-columns:1fr}
        .fx-spy nav{top:0;background:rgba(11,14,20,.88);backdrop-filter:blur(12px);padding:12px 0;z-index:5}
        .fx-spy nav a{display:inline-block;border-left:0;border-radius:10px;padding:7px 12px}}
      @media (prefers-reduced-motion: reduce){.fx-spy nav a{transition:none}}`}</style>
    <div ref={ref} className="fx-spy">
      <nav>{CHAPTERS.map(([id, label]) => <a key={id} href={`#${id}`}
        className={active === id ? 'on' : ''}>{label}</a>)}</nav>
      <article>{children}</article>
    </div></>);
}
