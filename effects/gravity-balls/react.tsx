'use client';
import { useEffect, useRef } from 'react';

type Ball = { x: number; y: number; vx: number; vy: number; r: number; m: number; c: string };
type Wave = { x: number; y: number; r: number; a: number };
const COLORS: string[] = ['#38bdf8', '#a78bfa', '#ff5d8f', '#ffd166', '#2ee6a8', '#ff8a3d'];

export default function GravityBalls({ count = 26 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext('2d')!;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let balls: Ball[] = [], waves: Wave[] = [], raf = 0, visible = true;
    let mx = -999, my = -999, pmx = -999, pmy = -999;
    const resize = (): void => {
      cv.width = innerWidth; cv.height = innerHeight;
      const n = innerWidth < 640 ? Math.min(16, count) : count;
      balls = Array.from({ length: n }, (_: unknown, i: number): Ball => {
        const r = 14 + Math.random() * 21;
        return { x: r + Math.random() * (cv.width - 2 * r),
          y: Math.random() * cv.height * .55,
          vx: (Math.random() - .5) * 5, vy: Math.random() * 3,
          r, m: r * r, c: COLORS[i % COLORS.length] };
      });
    };
    const paint = (b: Ball): void => {
      const g = ctx.createRadialGradient(b.x - b.r * .35, b.y - b.r * .4, b.r * .1, b.x, b.y, b.r);
      g.addColorStop(0, '#ffffff'); g.addColorStop(.35, b.c); g.addColorStop(1, '#10182e');
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7);
      ctx.shadowColor = b.c; ctx.shadowBlur = 22; ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0;
    };
    const step = (): void => {
      for (const b of balls) {
        b.vy += .26; b.x += b.vx; b.y += b.vy; b.vx *= .999;
        const dx = b.x - mx, dy = b.y - my, d2 = dx * dx + dy * dy, R = b.r + 95;
        if (d2 < R * R && d2 > 1) {
          const d = Math.sqrt(d2), f = (1 - d / R) * 1.5;
          b.vx += dx / d * f + (mx - pmx) * .06;
          b.vy += dy / d * f + (my - pmy) * .06;
        }
        if (b.x < b.r) { b.x = b.r; b.vx *= -.82; }
        if (b.x > cv.width - b.r) { b.x = cv.width - b.r; b.vx *= -.82; }
        if (b.y < b.r) { b.y = b.r; b.vy *= -.82; }
        if (b.y > cv.height - b.r) {
          b.y = cv.height - b.r; b.vy *= -.82; b.vx *= .94;
          if (Math.abs(b.vy) < .7) b.vy = 0;
        }
      }
      for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
        const a = balls[i], b = balls[j];
        const dx = b.x - a.x, dy = b.y - a.y, min = a.r + b.r, d2 = dx * dx + dy * dy;
        if (d2 >= min * min || d2 === 0) continue;
        const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, over = (min - d) / 2;
        a.x -= nx * over; a.y -= ny * over; b.x += nx * over; b.y += ny * over;
        const p = 2 * (a.vx * nx + a.vy * ny - b.vx * nx - b.vy * ny) / (a.m + b.m);
        a.vx -= p * b.m * nx; a.vy -= p * b.m * ny;
        b.vx += p * a.m * nx; b.vy += p * a.m * ny;
      }
    };
    const draw = (): void => {
      raf = 0;
      ctx.fillStyle = 'rgba(11,14,20,.38)'; ctx.fillRect(0, 0, cv.width, cv.height);
      step(); for (const b of balls) paint(b);
      waves = waves.filter((w: Wave) => w.a > .02);
      for (const w of waves) {
        w.r += 13; w.a *= .9;
        ctx.beginPath(); ctx.arc(w.x, w.y, w.r, 0, 7);
        ctx.strokeStyle = `rgba(160,210,255,${w.a})`; ctx.lineWidth = 3; ctx.stroke();
      }
      pmx = mx; pmy = my;
      if (visible) raf = requestAnimationFrame(draw);
    };
    const onMove = (e: PointerEvent): void => { mx = e.clientX; my = e.clientY; };
    const boom = (e: PointerEvent): void => {
      waves.push({ x: e.clientX, y: e.clientY, r: 8, a: .85 });
      for (const b of balls) {
        const dx = b.x - e.clientX, dy = b.y - e.clientY;
        const d = Math.max(40, Math.hypot(dx, dy)), f = Math.min(17, 5200 / d);
        b.vx += dx / d * f; b.vy += dy / d * f - 3;
      }
    };
    resize();
    if (reduced) {
      ctx.fillStyle = '#0b0e14'; ctx.fillRect(0, 0, cv.width, cv.height);
      balls.forEach((b: Ball, i: number) => { b.y = cv.height - b.r - (i % 3) * 8; paint(b); });
    } else {
      raf = requestAnimationFrame(draw);
      addEventListener('resize', resize);
      addEventListener('pointermove', onMove);
      addEventListener('pointerdown', boom);
    }
    const io = new IntersectionObserver(([e]: IntersectionObserverEntry[]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf); raf = 0;
      if (visible && !reduced) raf = requestAnimationFrame(draw);
    });
    io.observe(cv);
    return () => { cancelAnimationFrame(raf); io.disconnect();
      removeEventListener('resize', resize);
      removeEventListener('pointermove', onMove);
      removeEventListener('pointerdown', boom); };
  }, [count]);
  return (
    <div style={{ minHeight: '100vh', background: '#0b0e14', color: '#e6e9f0', overflow: 'hidden' }}>
      <canvas ref={ref} aria-hidden="true"
        style={{ position: 'fixed', inset: 0, cursor: 'crosshair' }} />
      <main style={{ position: 'relative', textAlign: 'center', padding: '9vh 24px 0', pointerEvents: 'none' }}>
        <h1 style={{ fontSize: 'clamp(34px,7vw,58px)', margin: 0 }}>重力小球</h1>
        <p style={{ color: '#9fb0d0' }}>移动鼠标拨动小球 · 点击任意处引爆冲击波</p>
      </main>
    </div>
  );
}
