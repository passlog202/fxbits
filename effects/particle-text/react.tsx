'use client';
import { useEffect, useRef } from 'react';

interface TextParticle {
  hx: number; hy: number; x: number; y: number;
  vx: number; vy: number; h: number; z: number;
}

export default function ParticleText({ text = '粒子文字' }: { text?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, raf = 0, mx = -9999, my = -9999;
    let visible = true;
    let pts: TextParticle[] = [];
    const build = (): void => {
      const off = document.createElement('canvas');
      const size = Math.min(W / (text.length + 0.7), H * 0.34, 190);
      off.width = W;
      off.height = H;
      const o = off.getContext('2d');
      if (!o) return;
      o.font = `800 ${size}px system-ui,"PingFang SC","Microsoft YaHei",sans-serif`;
      o.textAlign = 'center';
      o.textBaseline = 'middle';
      o.fillStyle = '#fff';
      o.fillText(text, W / 2, H * 0.55);
      const data = o.getImageData(0, 0, W, H).data;
      const step = W < 768 ? 6 : 4;
      pts = [];
      for (let y = 0; y < H; y += step) {
        for (let x = 0; x < W; x += step) {
          if (data[(y * W + x) * 4 + 3] > 128) {
            pts.push({
              hx: x, hy: y,
              x: reduced ? x : Math.random() * W,
              y: reduced ? y : Math.random() * H,
              vx: 0, vy: 0,
              h: 185 + Math.floor((x / W) * 135),
              z: 0.9 + Math.random() * 1.1,
            });
          }
        }
      }
    };
    const frame = (): void => {
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = 'rgba(11,14,20,.34)';
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      const rad = W < 768 ? 80 : 115;
      for (const p of pts) {
        if (!reduced) {
          const dx = p.x - mx, dy = p.y - my;
          const d2 = dx * dx + dy * dy;
          if (d2 < rad * rad && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const f = (1 - d / rad) * 2.6;
            p.vx += (dx / d) * f;
            p.vy += (dy / d) * f;
          }
          p.vx += (p.hx - p.x) * 0.016;
          p.vy += (p.hy - p.y) * 0.016;
          p.vx *= 0.86;
          p.vy *= 0.86;
          p.x += p.vx;
          p.y += p.vy;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.z * 2.3, 0, 7);
        ctx.fillStyle = `hsla(${p.h},100%,68%,.13)`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.z, 0, 7);
        ctx.fillStyle = `hsla(${p.h},100%,82%,.95)`;
        ctx.fill();
      }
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
      build();
      if (reduced) frame();
    };
    const onMove = (e: PointerEvent): void => { mx = e.clientX; my = e.clientY; };
    const onLeave = (): void => { mx = -9999; my = -9999; };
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
      addEventListener('pointerleave', onLeave);
      raf = requestAnimationFrame(frame);
    }
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener('resize', resize);
      removeEventListener('pointermove', onMove);
      removeEventListener('pointerleave', onLeave);
    };
  }, [text]);
  return <canvas ref={ref} aria-hidden="true"
    style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }} />;
}
