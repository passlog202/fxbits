'use client';
import { useMemo } from 'react';
export default function TopoLines({ rings = 26 }: { rings?: number }) {
  const paths = useMemo(() => Array.from({ length: rings }, (_, ring) => {
    const r0 = 40 + ring * 36; let d = '';
    for (let a = 0; a <= 360; a += 6) { const rad = a * Math.PI / 180;
      const r = r0 + Math.sin(rad*3 + ring*.7)*14 + Math.sin(rad*5 - ring*.4)*7;
      d += (a === 0 ? 'M' : 'L') + (500 + Math.cos(rad)*r).toFixed(1) + ' ' +
        (500 + Math.sin(rad)*r*.82).toFixed(1); }
    return { d: d + 'Z', o: .05 + (ring % 5) * .035 }; }), [rings]);
  return (<>
    <style>{`.fx-topo{position:fixed;inset:0;z-index:-1;display:grid;place-items:center;overflow:hidden}
      .fx-topo svg{width:160vmax;height:160vmax;animation:fx-breathe 14s ease-in-out infinite alternate}
      @keyframes fx-breathe{from{transform:scale(1) rotate(0deg)}to{transform:scale(1.06) rotate(2deg)}}
      @media (prefers-reduced-motion: reduce){.fx-topo svg{animation:none}}`}</style>
    <div className="fx-topo" aria-hidden="true">
      <svg viewBox="0 0 1000 1000">{paths.map((p, i) =>
        <path key={i} d={p.d} fill="none" stroke={`rgba(110,150,255,${p.o})`} />)}</svg>
    </div></>);
}
