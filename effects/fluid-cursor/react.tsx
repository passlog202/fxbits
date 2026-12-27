'use client';
import { useEffect, useRef } from 'react';

interface InkParticle {
  x: number; y: number; vx: number; vy: number;
  r: number; life: number; h: number; sw: number;
}

export default function FluidCursor({ fade = 0.085 }: { fade?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, raf = 0, hue = 190, lastMove = -9999;
    let visible = true;
    let lx: number | null = null;
    let ly: number | null = null;
    let pts: InkParticle[] = [];
    const spawn = (x: number, y: number, vx: number, vy: number, big: boolean): void => {
      const cap = W < 768 ? 220 : 420;
      if (pts.length >= cap) pts.splice(0, pts.length - cap + 1);
      pts.push({
        x, y,
        vx: vx + (Math.random() - 0.5) * 0.7,
        vy: vy + (Math.random() - 0.5) * 0.7,
        r: (big ? 16 : 9) + Math.random() * 14,
        life: 1,
        h: hue + Math.random() * 46 - 23,
        sw: Math.random() * 7,
      });
    };
    const inject = (x: number, y: number, px: number, py: number, big: boolean): void => {
      const dx = x - px, dy = y - py;
      const steps = Math.max(1, Math.min(14, Math.floor(Math.hypot(dx, dy) / 9)));
      hue = (hue + steps * 1.6) % 360;
      for (let i = 0; i < steps; i++) {
        const f = i / steps;
        spawn(px + dx * f, py + dy * f, dx * 0.045, dy * 0.045, big);
      }
    };
    const still = (): void => {
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 7; i++) {
        const x = W * (0.18 + i * 0.11);
        const y = H * (0.5 + Math.sin(i * 1.4) * 0.16);
        const g = ctx.createRadialGradient(x, y, 0, x, y, 110);
        g.addColorStop(0, `hsla(${190 + i * 26},100%,66%,.5)`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, 110, 0, 7);
        ctx.fill();
      }
    };
    const frame = (now: number): void => {
      const t = now * 0.001;
      if (now - lastMove > 2200) {
        const x = W / 2 + Math.cos(t * 0.7) * W * 0.3;
        const y = H / 2 + Math.sin(t * 1.13) * H * 0.26;
        if (lx !== null && ly !== null) inject(x, y, lx, ly, false);
        lx = x;
        ly = y;
      }
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = `rgba(11,14,20,${fade})`;
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = pts.length - 1; i >= 0; i--) {
        const p = pts[i];
        p.sw += 0.045;
        p.vx += Math.cos(p.sw) * 0.022;
        p.vy += Math.sin(p.sw) * 0.022 - 0.006;
        p.vx *= 0.965;
        p.vy *= 0.965;
        p.x += p.vx;
        p.y += p.vy;
        p.r += 0.55;
        p.life -= 0.011;
        if (p.life <= 0) { pts.splice(i, 1); continue; }
        const a = p.life * 0.16;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 7);
        ctx.fillStyle = `hsla(${p.h},100%,62%,${a})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 0.42, 0, 7);
        ctx.fillStyle = `hsla(${p.h},100%,80%,${a * 1.5})`;
        ctx.fill();
      }
      if (visible) raf = requestAnimationFrame(frame);
    };
    const resize = (): void => {
      const dpr = Math.min(window.devicePixelRatio || 1, innerWidth < 768 ? 1 : 1.5);
      W = innerWidth;
      H = innerHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      cv.style.width = `${W}px`;
      cv.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#0b0e14';
      ctx.fillRect(0, 0, W, H);
      if (reduced) still();
    };
    const onMove = (e: PointerEvent): void => {
      lastMove = performance.now();
      if (lx !== null && ly !== null) inject(e.clientX, e.clientY, lx, ly, false);
      lx = e.clientX;
      ly = e.clientY;
    };
    const onDown = (e: PointerEvent): void => {
      lastMove = performance.now();
      for (let i = 0; i < 26; i++) {
        const a = (i / 26) * 6.283;
        spawn(e.clientX, e.clientY, Math.cos(a) * 2.6, Math.sin(a) * 2.6, true);
      }
      lx = e.clientX;
      ly = e.clientY;
    };
    resize();
    addEventListener('resize', resize);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduced) raf = requestAnimationFrame(frame);
    });
    io.observe(cv);
    if (!reduced) {
      addEventListener('pointermove', onMove);
      addEventListener('pointerdown', onDown);
      raf = requestAnimationFrame(frame);
    }
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener('resize', resize);
      removeEventListener('pointermove', onMove);
      removeEventListener('pointerdown', onDown);
    };
  }, [fade]);
  return <canvas ref={ref} aria-hidden="true"
    style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }} />;
}
