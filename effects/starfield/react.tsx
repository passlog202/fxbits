'use client';
import { useEffect, useRef } from 'react';
export default function Starfield({ density = 9000 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = cv.getContext('2d')!;
    let stars: {x:number;y:number;r:number;p:number;s:number}[] = [], raf = 0, visible = true;
    const resize = () => { cv.width = innerWidth; cv.height = innerHeight;
      const n = Math.min(220, Math.floor(cv.width * cv.height / density));
      stars = Array.from({ length: n }, () => ({ x: Math.random()*cv.width, y: Math.random()*cv.height,
        r: Math.random()*1.4+.3, p: Math.random()*6.28, s: .4+Math.random() })); };
    const draw = (t: number) => { ctx.clearRect(0,0,cv.width,cv.height);
      for (const s of stars) { const a = .35+.65*Math.abs(Math.sin(t/900*s.s+s.p));
        ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,7);
        ctx.fillStyle = `rgba(200,220,255,${a})`; ctx.fill(); }
      if (visible) raf = requestAnimationFrame(draw); };
    resize(); raf = requestAnimationFrame(draw);
    addEventListener('resize', resize);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting;
      cancelAnimationFrame(raf); if (visible) raf = requestAnimationFrame(draw); });
    io.observe(cv);
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', resize); };
  }, [density]);
  return <canvas ref={ref} aria-hidden="true" style={{ position:'fixed', inset:0, zIndex:-1 }} />;
}
