'use client';
import { useEffect, useRef, type PointerEvent } from 'react';
const CARDS=[['深海','向下潜，压力和安静一起变大。','#2745c9,#101d4d'],
 ['晚霞','一天里最温柔的十分钟。','#c2185b,#4a0e2e'],
 ['雨林','叶子比伞大，雨声比话密。','#0e6e6e,#062a2a'],
 ['沙漠','风把时间吹成波浪的形状。','#b45309,#3f1d02'],
 ['极光','天空在夜里悄悄放烟花。','#6d28d9,#1e1040'],
 ['冰川','蓝得不真实，却是真的。','#155e75,#082f3a']];
export default function HorizontalScroll() {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, l: 0 });
  useEffect(() => { const rail = ref.current; if (!rail) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const wheel = (e: WheelEvent) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault(); rail.scrollLeft += e.deltaY; } };
    rail.addEventListener('wheel', wheel, { passive: false });
    return () => rail.removeEventListener('wheel', wheel); }, []);
  const down = (e: PointerEvent) => { const rail = ref.current; if (!rail) return;
    drag.current = { down: true, x: e.clientX, l: rail.scrollLeft };
    rail.classList.add('dragging'); rail.setPointerCapture(e.pointerId); };
  const move = (e: PointerEvent) => { const rail = ref.current; if (!rail || !drag.current.down) return;
    rail.scrollLeft = drag.current.l - (e.clientX - drag.current.x); };
  const up = () => { drag.current.down = false; ref.current?.classList.remove('dragging'); };
  return (<>
    <style>{`.fx-hscroll{display:flex;gap:18px;overflow-x:auto;padding:8px 24px 26px;cursor:grab;
      scroll-snap-type:x proximity;scrollbar-width:none;
      -webkit-mask-image:linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent);
      mask-image:linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent)}
      .fx-hscroll::-webkit-scrollbar{display:none}
      .fx-hscroll.dragging{cursor:grabbing;scroll-snap-type:none}
      .fx-hscroll section{flex:0 0 272px;height:340px;border-radius:22px;padding:26px;box-sizing:border-box;
        scroll-snap-align:start;display:flex;flex-direction:column;justify-content:flex-end;
        border:1px solid rgba(160,185,255,.18);user-select:none}
      .fx-hscroll b{font-size:23px;display:block;margin-bottom:8px}
      .fx-hscroll span{color:rgba(235,240,255,.85);line-height:1.65;font-size:14px}`}</style>
    <div ref={ref} className="fx-hscroll" onPointerDown={down} onPointerMove={move}
      onPointerUp={up} onPointerCancel={up}>
      {CARDS.map(([t, s, g]) => <section key={t} style={{ background: `linear-gradient(165deg,${g})` }}>
        <b>{t}</b><span>{s}</span></section>)}
    </div></>);
}
