'use client';
import { useEffect, useRef } from 'react';
export default function RainEffect({ wind = -2.2 }: { wind?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => { const cv = ref.current; if (!cv) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = cv.getContext('2d')!;
    let drops: any[] = [], raf = 0, visible = true;
    const make = () => ({x:Math.random()*(cv.width+200),y:Math.random()*-cv.height,
      len:12+Math.random()*18,sp:9+Math.random()*8,op:.12+Math.random()*.3});
    const resize = () => { cv.width = innerWidth; cv.height = innerHeight;
      drops = Array.from({length:Math.min(160,Math.floor(cv.width/7))}, make); };
    const draw = () => { ctx.clearRect(0,0,cv.width,cv.height); ctx.lineCap='round';
      for (const d of drops) { d.y+=d.sp; d.x+=wind;
        if (d.y>cv.height+30) Object.assign(d, make(), {y:-30});
        const g = ctx.createLinearGradient(d.x,d.y,d.x-wind*1.6,d.y-d.len);
        g.addColorStop(0,`rgba(170,200,255,${d.op})`); g.addColorStop(1,'rgba(170,200,255,0)');
        ctx.beginPath(); ctx.moveTo(d.x,d.y); ctx.lineTo(d.x-wind*1.6,d.y-d.len);
        ctx.strokeStyle=g; ctx.lineWidth=1.2; ctx.stroke(); }
      if (visible) raf = requestAnimationFrame(draw); };
    resize(); raf = requestAnimationFrame(draw); addEventListener('resize', resize);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting;
      cancelAnimationFrame(raf); if (visible) raf = requestAnimationFrame(draw); });
    io.observe(cv);
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', resize); }; }, [wind]);
  return <canvas ref={ref} aria-hidden="true" style={{ position:'fixed', inset:0, zIndex:-1 }} />;
}
