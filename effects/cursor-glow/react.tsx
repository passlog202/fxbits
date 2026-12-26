'use client';
import { useEffect, useRef } from 'react';
export default function CursorGlow({ size = 520 }: { size?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { const el = ref.current; if (!el) return;
    if (!matchMedia('(pointer:fine)').matches ||
        matchMedia('(prefers-reduced-motion: reduce)').matches) { el.style.display='none'; return; }
    let tx = innerWidth/2, ty = innerHeight/2, x = tx, y = ty, raf = 0;
    const move = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; };
    const loop = () => { x += (tx-x)*.12; y += (ty-y)*.12;
      el.style.transform = `translate(${x-size/2}px,${y-size/2}px)`;
      raf = requestAnimationFrame(loop); };
    addEventListener('pointermove', move); raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', move); }; }, [size]);
  return <div ref={ref} aria-hidden="true" style={{ position:'fixed', width:size, height:size,
    borderRadius:'50%', pointerEvents:'none', left:0, top:0, mixBlendMode:'screen',
    background:'radial-gradient(circle,rgba(79,124,255,.32),transparent 65%)' }} />;
}
