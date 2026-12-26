'use client';
import { useMemo } from 'react';
export default function Bubbles({ count = 18 }: { count?: number }) {
  const list = useMemo(() => Array.from({ length: count }, (_, i) => {
    const s = 10 + ((i * 37) % 54);
    return { s, left: (i * 53) % 100, dur: 7 + ((i * 29) % 9),
      delay: -((i * 41) % 14), op: .35 + ((i * 17) % 55) / 100 }; }), [count]);
  return (<>
    <style>{`.fx-bub{position:fixed;bottom:-90px;border-radius:50%;pointer-events:none;
        background:radial-gradient(circle at 32% 30%,rgba(255,255,255,.75),rgba(160,220,255,.12) 45%,rgba(120,200,255,.05) 70%);
        border:1px solid rgba(190,230,255,.35);animation:fx-rise linear infinite}
      @keyframes fx-rise{0%{transform:translate(0,0)}25%{transform:translate(14px,-28vh)}
        50%{transform:translate(-12px,-55vh)}75%{transform:translate(10px,-82vh)}
        100%{transform:translate(-6px,-112vh)}}
      @media (prefers-reduced-motion: reduce){.fx-bub{display:none}}`}</style>
    {list.map((b, i) => <i key={i} className="fx-bub" aria-hidden="true" style={{
      width: b.s, height: b.s, left: `${b.left}vw`, animationDuration: `${b.dur}s`,
      animationDelay: `${b.delay}s`, opacity: b.op }} />)}</>);
}
