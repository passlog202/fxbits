'use client';
import { useEffect, useRef } from 'react';

interface OrbParticle {
  a: number; r: number; s: number; z: number; h: number; w: number;
}
const HUES: number[] = [265, 200, 320, 175];

export default function PlasmaOrb({ radiusRatio = 0.2 }: { radiusRatio?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, cx = 0, cy = 0, R = 0, raf = 0;
    let visible = true, mx = -9999, my = -9999, boost = 0;
    let pts: OrbParticle[] = [];
    const arc = (): void => {
      const a = Math.random() * 7;
      const x = cx + Math.cos(a) * R * 0.92;
      const y = cy + Math.sin(a) * R * 0.92;
      const ex = cx + Math.cos(a) * (R * 1.25 + Math.random() * R * 0.8);
      const ey = cy + Math.sin(a) * (R * 1.25 + Math.random() * R * 0.8);
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let i = 1; i < 7; i++) {
        const f = i / 7;
        const j = (Math.random() - 0.5) * R * 0.34 * (1 - f);
        ctx.lineTo(x + (ex - x) * f - Math.sin(a) * j, y + (ey - y) * f + Math.cos(a) * j);
      }
      ctx.strokeStyle = `hsla(${HUES[Math.floor(Math.random() * 4)]},100%,78%,${0.25 + boost * 0.4})`;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    };
    const frame = (now: number): void => {
      const t = now * 0.001;
      const md = Math.hypot(mx - cx, my - cy);
      boost += (Math.max(0, 1 - md / (R * 3.2)) - boost) * 0.06;
      const power = 1 + boost * 1.5;
      const pulse = 1 + Math.sin(t * 2.4) * 0.035 + boost * 0.05;
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = 'rgba(11,14,20,.30)';
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      let g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 3.1 * pulse);
      g.addColorStop(0, `rgba(140,80,255,${0.34 * power})`);
      g.addColorStop(0.45, `rgba(60,90,255,${0.13 * power})`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 3.1 * pulse, 0, 7);
      ctx.fill();
      for (const p of pts) {
        p.a += p.s * power;
        const rr = p.r + Math.sin(t * 1.7 + p.w) * R * 0.05;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(p.a) * rr, cy + Math.sin(p.a) * rr * 0.86,
          p.z * (1 + boost * 0.8), 0, 7);
        ctx.fillStyle = `hsla(${p.h},100%,74%,${0.55 + boost * 0.4})`;
        ctx.fill();
      }
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R * pulse, 0, 7);
      ctx.clip();
      g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R * 1.15);
      g.addColorStop(0, 'rgba(255,255,255,.98)');
      g.addColorStop(0.28, 'rgba(190,170,255,.95)');
      g.addColorStop(0.62, 'rgba(110,60,240,.92)');
      g.addColorStop(1, 'rgba(30,10,90,.95)');
      ctx.fillStyle = g;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
      for (let i = 0; i < 5; i++) {
        const a = t * (0.5 + i * 0.17) + i * 2.4;
        const bx = cx + Math.cos(a) * R * 0.48;
        const by = cy + Math.sin(a * 1.3) * R * 0.42;
        const bg = ctx.createRadialGradient(bx, by, 0, bx, by, R * 0.55);
        bg.addColorStop(0, `hsla(${HUES[i % 4]},100%,80%,${0.5 * power})`);
        bg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.arc(bx, by, R * 0.55, 0, 7);
        ctx.fill();
      }
      ctx.restore();
      ctx.beginPath();
      ctx.arc(cx, cy, R * pulse, 0, 7);
      ctx.strokeStyle = `rgba(205,180,255,${0.5 + boost * 0.45})`;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      const arcs = reduced ? 5 : Math.round(4 + boost * 12);
      for (let i = 0; i < arcs; i++) if (Math.random() < 0.75) arc();
      if (visible && !reduced) raf = requestAnimationFrame(frame);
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
      cx = W / 2;
      cy = H * 0.44;
      R = Math.min(W, H) * radiusRatio;
      const n = W < 768 ? 70 : 150;
      pts = Array.from({ length: n }, (_, i): OrbParticle => ({
        a: Math.random() * 7,
        r: R * (1.08 + Math.random() * 0.85),
        s: (0.002 + Math.random() * 0.006) * (i % 2 ? 1 : -1),
        z: 0.8 + Math.random() * 1.9,
        h: HUES[i % 4],
        w: Math.random() * 7,
      }));
      ctx.fillStyle = '#0b0e14';
      ctx.fillRect(0, 0, W, H);
      if (reduced) frame(1200);
    };
    const onMove = (e: PointerEvent): void => { mx = e.clientX; my = e.clientY; };
    resize();
    addEventListener('resize', resize);
    addEventListener('pointermove', onMove);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduced) raf = requestAnimationFrame(frame);
    });
    io.observe(cv);
    if (!reduced) raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener('resize', resize);
      removeEventListener('pointermove', onMove);
    };
  }, [radiusRatio]);
  return <canvas ref={ref} aria-hidden="true"
    style={{ position: 'fixed', inset: 0, zIndex: -1 }} />;
}
