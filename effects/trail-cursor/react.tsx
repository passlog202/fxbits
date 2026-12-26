'use client';
import { useEffect, useRef } from 'react';
export default function TrailCursor({ max = 90 }: { max?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => { const cv = ref.current; if (!cv) return;
    if (!matchMedia('(pointer:fine)').matches ||
        matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = cv.getContext('2d')!;
    let parts: any[] = [], hue = 210, raf = 0, last: { x: number; y: number } | null = null;
    const resize = () => { cv.width = innerWidth; cv.height = innerHeight; };
    const loop = () => { ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.globalCompositeOperation = 'lighter';
      parts = parts.filter(p => p.life > 0);
      for (const p of parts) { p.x += p.vx; p.y += p.vy; p.vy -= .015; p.life -= .022;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * p.life, 0, 7);
        ctx.fillStyle = `hsla(${p.hue},95%,68%,${p.life})`; ctx.fill(); }
      raf = parts.length ? requestAnimationFrame(loop) : 0;
      if (!raf) ctx.clearRect(0, 0, cv.width, cv.height); };
    const move = (e: PointerEvent) => {
      const speed = last ? Math.hypot(e.clientX - last.x, e.clientY - last.y) : 0;
      last = { x: e.clientX, y: e.clientY }; hue = (hue + 2.5) % 360;
      const n = Math.min(4, 1 + Math.floor(speed / 14));
      for (let k = 0; k < n && parts.length < max; k++)
        parts.push({ x: e.clientX + (Math.random() - .5) * 10, y: e.clientY + (Math.random() - .5) * 10,
          vx: (Math.random() - .5) * .9, vy: (Math.random() - .5) * .9 - .4,
          r: 3.5 + Math.random() * 4.5, life: 1, hue });
      if (!raf) raf = requestAnimationFrame(loop); };
    resize(); addEventListener('resize', resize); addEventListener('pointermove', move);
    return () => { cancelAnimationFrame(raf);
      removeEventListener('resize', resize); removeEventListener('pointermove', move); }; }, [max]);
  return <canvas ref={ref} aria-hidden="true" style={{ position: 'fixed', inset: 0,
    pointerEvents: 'none', zIndex: 60 }} />;
}
