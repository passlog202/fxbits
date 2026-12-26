'use client';
import { useEffect, useRef, type ReactNode } from 'react';
export default function StickyStack({ cards }:
  { cards: { title: string; desc: string; bg: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current; if (!root) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = [...root.querySelectorAll<HTMLElement>('.fx-card')];
    let ticking = false;
    const update = () => {
      els.forEach((card, i) => { const next = els[i + 1]; if (!next) return;
        const r = next.getBoundingClientRect(), vh = innerHeight;
        const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * .72)));
        card.style.transform = `scale(${1 - p * .07})`;
        card.style.filter = `brightness(${1 - p * .28})`; });
      ticking = false; };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    addEventListener('scroll', onScroll, { passive: true }); update();
    return () => removeEventListener('scroll', onScroll);
  }, []);
  return (<>
    <style>{`.fx-card{position:sticky;top:9vh;height:62vh;border-radius:26px;
        padding:clamp(26px,5vw,48px);margin-bottom:6vh;display:flex;flex-direction:column;
        justify-content:flex-end;border:1px solid rgba(255,255,255,.16);
        box-shadow:0 -14px 44px rgba(0,0,0,.45);transform-origin:center top;will-change:transform}
      .fx-card h2{margin:0 0 10px;font-size:clamp(26px,5vw,40px)}
      .fx-card p{margin:0;color:rgba(255,255,255,.82);line-height:1.7;max-width:34em}
      .fx-card .no{font-size:15px;font-weight:800;letter-spacing:.22em;opacity:.75;margin-bottom:auto}`}</style>
    <div ref={ref}>
      {cards.map((c, i) => (
        <section key={i} className="fx-card" style={{ background: c.bg }}>
          <span className="no">0{i + 1}</span><h2>{c.title}</h2><p>{c.desc}</p>
        </section>))}
    </div></>);
}
