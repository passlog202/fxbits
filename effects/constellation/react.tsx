'use client';
import { useEffect, useRef } from 'react';
export default function Constellation({ link = 130 }: { link?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => { const cv = ref.current; if (!cv) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = cv.getContext('2d')!;
    let pts: any[] = [], raf = 0, visible = true;
    const resize = () => { cv.width = innerWidth; cv.height = innerHeight;
      const n = Math.min(90, Math.floor(cv.width*cv.height/16000));
      pts = Array.from({length:n}, () => ({x:Math.random()*cv.width,y:Math.random()*cv.height,
        vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:1+Math.random()*1.6})); };
    const draw = () => { ctx.clearRect(0,0,cv.width,cv.height);
      for (const p of pts) { p.x+=p.vx; p.y+=p.vy;
        if (p.x<0||p.x>cv.width) p.vx*=-1; if (p.y<0||p.y>cv.height) p.vy*=-1; }
      for (let i=0;i<pts.length;i++) for (let j=i+1;j<pts.length;j++) {
        const a=pts[i],b=pts[j],dx=a.x-b.x,dy=a.y-b.y,d=dx*dx+dy*dy;
        if (d<link*link) { ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y);
          ctx.strokeStyle=`rgba(110,150,255,${(1-Math.sqrt(d)/link)*.45})`; ctx.stroke(); } }
      for (const p of pts) { ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,7);
        ctx.fillStyle='rgba(190,215,255,.9)'; ctx.fill(); }
      if (visible) raf = requestAnimationFrame(draw); };
    resize(); raf = requestAnimationFrame(draw); addEventListener('resize', resize);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting;
      cancelAnimationFrame(raf); if (visible) raf = requestAnimationFrame(draw); });
    io.observe(cv);
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', resize); }; }, [link]);
  return <canvas ref={ref} aria-hidden="true" style={{ position:'fixed', inset:0, zIndex:-1 }} />;
}
