'use client';

import { useEffect, useRef } from 'react';

type Props = { gap?: number; radius?: number; color?: string };

export default function DotGridWave({ gap = 26, radius = 130, color = '120,160,255' }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cv.style.display = 'none'; return; }
    const ctx = cv.getContext('2d')!;
    let dots: { x: number; y: number }[] = [], mx = -9999, my = -9999, raf = 0, visible = true;
    const resize = () => {
      cv.width = innerWidth; cv.height = innerHeight; dots = [];
      for (let y = gap; y < cv.height; y += gap)
        for (let x = gap; x < cv.width; x += gap) dots.push({ x, y });
    };
    const draw = () => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      for (const d of dots) {
        const t = Math.max(0, 1 - Math.hypot(d.x - mx, d.y - my) / radius);
        ctx.beginPath(); ctx.arc(d.x, d.y, 1.2 + t * 2.6, 0, 7);
        ctx.fillStyle = `rgba(${color},${0.25 + t * 0.75})`; ctx.fill();
      }
      if (visible) raf = requestAnimationFrame(draw);
    };
    const move = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; };
    resize(); draw();
    addEventListener('resize', resize); addEventListener('pointermove', move);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting; cancelAnimationFrame(raf); if (visible) draw();
    });
    io.observe(cv);
    return () => { cancelAnimationFrame(raf); io.disconnect();
      removeEventListener('resize', resize); removeEventListener('pointermove', move); };
  }, [gap, radius, color]);
  return <canvas ref={ref} aria-hidden="true"
    style={{ position: 'fixed', inset: 0, zIndex: -1 }} />;
}
