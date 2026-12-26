'use client';
import { useEffect, useRef } from 'react';
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null), ringRef = useRef<HTMLDivElement>(null);
  useEffect(() => { const dot = dotRef.current, ring = ringRef.current; if (!dot || !ring) return;
    if (!matchMedia('(pointer:fine)').matches ||
        matchMedia('(prefers-reduced-motion: reduce)').matches) {
      dot.style.display = ring.style.display = 'none'; return; }
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, raf = 0;
    const move = (e: PointerEvent) => { mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`; };
    const loop = () => { rx += (mx - rx) * .16; ry += (my - ry) * .16;
      ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop); };
    const over = (e: PointerEvent) => {
      const hit = (e.target as HTMLElement).closest('a,button,[data-cursor]');
      ring.classList.toggle('grow', !!hit); };
    addEventListener('pointermove', move); addEventListener('pointerover', over);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf);
      removeEventListener('pointermove', move); removeEventListener('pointerover', over); }; }, []);
  return (<>
    <style>{`@media (pointer:fine){body,a,button{cursor:none}}
      .fx-cur-dot,.fx-cur-ring{position:fixed;left:0;top:0;pointer-events:none;z-index:99;border-radius:50%;
        transform:translate(-50%,-50%)}
      .fx-cur-dot{width:7px;height:7px;background:#8fb0ff}
      .fx-cur-ring{width:38px;height:38px;border:1.5px solid rgba(143,176,255,.75);
        transition:width .25s,height .25s,background .25s,border-color .25s}
      .fx-cur-ring.grow{width:64px;height:64px;background:rgba(79,124,255,.14);border-color:rgba(180,205,255,.95)}
      @media (pointer:coarse){.fx-cur-dot,.fx-cur-ring{display:none}}`}</style>
    <div ref={ringRef} className="fx-cur-ring" aria-hidden="true" />
    <div ref={dotRef} className="fx-cur-dot" aria-hidden="true" /></>);
}
