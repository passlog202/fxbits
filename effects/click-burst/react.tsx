'use client';
import { useEffect, useRef } from 'react';
export default function ClickBurst({ count = 26 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => { const cv = ref.current; if (!cv) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = cv.getContext('2d')!;
    const COLORS = ['#4f7cff','#b45cff','#2fd4c4','#ffd166'];
    let parts: any[] = [], raf = 0;
    const resize = () => { cv.width = innerWidth; cv.height = innerHeight; };
    const loop = () => { ctx.clearRect(0,0,cv.width,cv.height);
      parts = parts.filter(p => p.life > 0);
      for (const p of parts) { p.x+=p.vx; p.y+=p.vy; p.vy+=.12; p.life-=.02;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,7);
        ctx.fillStyle=p.c; ctx.globalAlpha=Math.max(0,p.life); ctx.fill(); }
      ctx.globalAlpha=1;
      raf = parts.length ? requestAnimationFrame(loop) : 0; };
    const down = (e: PointerEvent) => {
      for (let i=0;i<count;i++){ const a=Math.random()*6.28, v=2+Math.random()*4.5;
        parts.push({x:e.clientX,y:e.clientY,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.5,
          r:2+Math.random()*3,life:1,c:COLORS[i%COLORS.length]}); }
      if (!raf) raf = requestAnimationFrame(loop); };
    resize(); addEventListener('resize', resize); addEventListener('pointerdown', down);
    return () => { cancelAnimationFrame(raf);
      removeEventListener('resize', resize); removeEventListener('pointerdown', down); }; }, [count]);
  return <canvas ref={ref} aria-hidden="true" style={{ position:'fixed', inset:0,
    pointerEvents:'none', zIndex:60 }} />;
}
