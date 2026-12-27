'use client';
import { useEffect, useRef } from 'react';

type Pt = { x: number; y: number; z: number; t: number };

export default function DotGlobe({ speed = 0.0035 }: { speed?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext('2d'); if (!ctx) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, R = 0, raf = 0, visible = true;
    let ry = 0.6, rx = -0.32, vy = speed, vx = 0;
    let drag: { x: number; y: number } | null = null;
    let pts: Pt[] = [];
    const build = (): void => {
      pts = []; const step = W < 640 ? 7 : 5;
      for (let lat = -80; lat <= 80; lat += step) {
        const la = lat * Math.PI / 180;
        const n = Math.max(6, Math.round(360 / step * Math.cos(la)));
        for (let i = 0; i < n; i++) {
          const lo = i / n * Math.PI * 2;
          pts.push({ x: Math.cos(la) * Math.sin(lo), y: Math.sin(la),
                     z: Math.cos(la) * Math.cos(lo), t: (lat + 80) / 160 });
        }
      }
    };
    const draw = (): void => {
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2, cy = H * 0.46;
      const g = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R * 1.55);
      g.addColorStop(0, 'rgba(56,140,255,.20)');
      g.addColorStop(0.62, 'rgba(90,80,255,.08)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.55, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7);
      ctx.strokeStyle = 'rgba(120,190,255,.35)'; ctx.stroke();
      const sy = Math.sin(ry), cyw = Math.cos(ry), sx = Math.sin(rx), cxw = Math.cos(rx);
      const out = pts.map((p) => {
        const x = p.x * cyw + p.z * sy, z = -p.x * sy + p.z * cyw;
        const y = p.y * cxw - z * sx, z2 = p.y * sx + z * cxw;
        return { x: cx + x * R, y: cy - y * R, z: z2, t: p.t };
      }).sort((a, b) => a.z - b.z);
      for (const p of out) {
        const f = (p.z + 1) / 2;
        ctx.beginPath(); ctx.arc(p.x, p.y, 0.7 + f * 1.9, 0, 7);
        ctx.fillStyle = `rgba(${90 + p.t * 120 | 0},${200 - p.t * 60 | 0},255,${0.06 + f * 0.9})`;
        ctx.fill();
      }
      if (!drag && !reduced) {
        ry += vy; rx += vx; vx *= 0.94; vy += (speed - vy) * 0.02;
        rx = Math.max(-1.1, Math.min(1.1, rx));
      }
      if (visible && !reduced) raf = requestAnimationFrame(draw);
    };
    const resize = (): void => {
      const d = Math.min(devicePixelRatio || 1, 1.6);
      W = innerWidth; H = innerHeight;
      cv.width = W * d; cv.height = H * d;
      cv.style.width = W + 'px'; cv.style.height = H + 'px';
      ctx.setTransform(d, 0, 0, d, 0, 0);
      R = Math.min(W, H) * 0.36; build();
      if (reduced) draw();
    };
    const down = (e: PointerEvent): void => {
      drag = { x: e.clientX, y: e.clientY }; cv.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent): void => {
      if (!drag) return;
      vy = (e.clientX - drag.x) * 0.00045; vx = (e.clientY - drag.y) * 0.0003;
      ry += vy * 8; rx = Math.max(-1.1, Math.min(1.1, rx + vx * 8));
      drag = { x: e.clientX, y: e.clientY };
      if (reduced) draw();
    };
    const end = (): void => { drag = null; };
    resize(); addEventListener('resize', resize);
    cv.addEventListener('pointerdown', down);
    cv.addEventListener('pointermove', move);
    cv.addEventListener('pointerup', end);
    cv.addEventListener('pointercancel', end);
    let io: IntersectionObserver | null = null;
    if (!reduced) {
      raf = requestAnimationFrame(draw);
      io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting; cancelAnimationFrame(raf);
        if (visible) raf = requestAnimationFrame(draw);
      });
      io.observe(cv);
    }
    return () => {
      cancelAnimationFrame(raf); io?.disconnect();
      removeEventListener('resize', resize);
      cv.removeEventListener('pointerdown', down);
      cv.removeEventListener('pointermove', move);
      cv.removeEventListener('pointerup', end);
      cv.removeEventListener('pointercancel', end);
    };
  }, [speed]);
  return <canvas ref={ref} aria-label="可拖拽旋转的点阵地球"
    style={{ position: 'fixed', inset: 0, cursor: 'grab', touchAction: 'none' }} />;
}
