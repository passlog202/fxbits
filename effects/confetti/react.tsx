'use client';
import { useEffect, useRef } from 'react';
export default function Confetti({ count = 90 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => { const cv = ref.current; if (!cv) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = cv.getContext('2d')!;
    const COLORS = ['#4f7cff','#b45cff','#2fd4c4','#ffd166','#ff6b9d'];
    let parts: any[] = [], raf = 0;
    const resize = () => { cv.width = innerWidth; cv.height = innerHeight; };
    const loop = () => { ctx.clearRect(0,0,cv.width,cv.height);
      parts = parts.filter(p => p.life>0 && p.y<cv.height+40);
      for (const p of parts) { p.x+=p.vx; p.y+=p.vy; p.vy+=.22; p.vx*=.985;
        p.rot+=p.vr; p.flip+=.18; p.life-=.006;
        ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rot);
        ctx.scale(1, Math.abs(Math.sin(p.flip))*.9+.1);
        ctx.globalAlpha = Math.min(1, p.life*1.6); ctx.fillStyle = p.c;
        ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h); ctx.restore(); }
      ctx.globalAlpha = 1;
      raf = parts.length ? requestAnimationFrame(loop) : 0; };
    const burst = (x: number, y: number) => {
      for (let i=0;i<count;i++){ const a=Math.random()*6.28, v=4+Math.random()*8;
        parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-4,w:5+Math.random()*6,
          h:8+Math.random()*8,rot:Math.random()*6.28,vr:(Math.random()-.5)*.3,
          flip:Math.random()*6.28,c:COLORS[i%COLORS.length],life:1}); }
      if (!raf) raf = requestAnimationFrame(loop); };
    const down = (e: PointerEvent) => burst(e.clientX, e.clientY);
    resize(); addEventListener('resize', resize); addEventListener('pointerdown', down);
    const t = setTimeout(() => burst(innerWidth/2, innerHeight*.4), 400);
    return () => { cancelAnimationFrame(raf); clearTimeout(t);
      removeEventListener('resize', resize); removeEventListener('pointerdown', down); }; }, [count]);
  return <canvas ref={ref} aria-hidden="true" style={{ position:'fixed', inset:0,
    pointerEvents:'none', zIndex:60 }} />;
}
