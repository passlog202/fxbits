'use client';
import { useRef, type PointerEvent, type ReactNode } from 'react';
export default function HologramCard({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const ok = () => matchMedia('(pointer:fine)').matches &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const move = (e: PointerEvent) => { const el = ref.current; if (!el || !ok()) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', px * 100 + '%');
    el.style.setProperty('--my', py * 100 + '%');
    el.style.setProperty('--ry', (px - .5) * 14 + 'deg');
    el.style.setProperty('--rx', (.5 - py) * 14 + 'deg'); };
  const leave = () => { const el = ref.current; if (!el) return;
    el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); };
  return (<>
    <style>{`.fx-holo{position:relative;border-radius:24px;overflow:hidden;background:linear-gradient(165deg,#1a2138,#0d1120 60%);border:1px solid #33436e;
        transform:perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .25s ease-out;will-change:transform}
      .fx-holo::before{content:"";position:absolute;inset:0;pointer-events:none;
        background:linear-gradient(115deg,transparent 20%,rgba(255,0,128,.35) 38%,rgba(255,200,0,.35) 48%,rgba(0,255,170,.35) 58%,rgba(0,140,255,.35) 68%,transparent 84%);
        background-size:250% 250%;background-position:var(--mx,50%) var(--my,50%);mix-blend-mode:color-dodge;opacity:.85}
      .fx-holo::after{content:"";position:absolute;inset:0;pointer-events:none;
        background:radial-gradient(420px circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,.28),transparent 60%);mix-blend-mode:overlay}
      @media (prefers-reduced-motion: reduce){.fx-holo{transition:none;transform:none}}`}</style>
    <section ref={ref} className="fx-holo" onPointerMove={move} onPointerLeave={leave}
      style={{ width: 340, height: 460, padding: 30 }}>{children}</section></>);
}
