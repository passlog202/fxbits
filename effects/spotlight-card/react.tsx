'use client';
import { useRef, type PointerEvent, type ReactNode } from 'react';
export default function SpotlightCard({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const move = (e: PointerEvent) => { const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    el.style.setProperty('--my', (e.clientY - r.top) + 'px'); };
  return (<>
    <style>{`.fx-spot{position:relative;overflow:hidden;border-radius:20px;background:#121722;border:1px solid #26304a}
      .fx-spot::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .3s;
        background:radial-gradient(320px circle at var(--mx,50%) var(--my,50%),rgba(79,124,255,.25),transparent 65%)}
      .fx-spot:hover::before{opacity:1}
      @media (prefers-reduced-motion: reduce){.fx-spot::before{transition:none}}`}</style>
    <section ref={ref} className="fx-spot" onPointerMove={move} style={{ padding: 28 }}>{children}</section></>);
}
