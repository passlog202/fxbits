'use client';
import { useEffect, useRef } from 'react';

type Piece = { x: number; y: number; vx: number; vy: number; w: number; h: number;
  c: string; rot: number; vr: number; flip: number; vf: number; ph: number;
  round: boolean; life: number };
const COLORS: string[] = ['#ffd166', '#ff5d8f', '#7c6cff', '#2ee6a8', '#38bdf8', '#ff8a3d', '#f472b6'];

export default function ConfettiCannon({ count = 110 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const fireRef = useRef<() => void>(() => {});
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext('2d')!;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ps: Piece[] = [], raf = 0, visible = true;
    const resize = (): void => { cv.width = innerWidth; cv.height = innerHeight; };
    const paint = (p: Piece): void => {
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.scale(1, Math.max(.12, Math.abs(Math.cos(p.flip))));
      ctx.globalAlpha = Math.min(1, p.life);
      ctx.fillStyle = p.c; ctx.shadowColor = p.c; ctx.shadowBlur = 6;
      if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.w * .55, 0, 7); ctx.fill(); }
      else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    };
    const draw = (): void => {
      raf = 0; ctx.clearRect(0, 0, cv.width, cv.height);
      ps = ps.filter((p: Piece) => p.y < cv.height + 40 && p.life > 0);
      for (const p of ps) {
        p.vy += .19; p.vx *= .992; p.vy *= .995;
        p.ph += .09; p.x += p.vx + Math.sin(p.ph) * 1.4; p.y += p.vy;
        p.rot += p.vr; p.flip += p.vf; if (p.vy > 2.5) p.life -= .006;
        paint(p);
      }
      if (ps.length && visible) raf = requestAnimationFrame(draw);
    };
    const burst = (x: number, dir: number, n: number): void => {
      for (let i = 0; i < n; i++) {
        const a = (dir > 0 ? -58 : -122) + (Math.random() - .5) * 46;
        const sp = 11 + Math.random() * 9, rad = a * Math.PI / 180;
        ps.push({ x, y: cv.height + 8, vx: Math.cos(rad) * sp, vy: Math.sin(rad) * sp,
          w: 5 + Math.random() * 7, h: 8 + Math.random() * 9, c: COLORS[i % COLORS.length],
          rot: Math.random() * 7, vr: (Math.random() - .5) * .32, flip: Math.random() * 7,
          vf: .12 + Math.random() * .22, ph: Math.random() * 7,
          round: Math.random() < .28, life: 1 });
      }
    };
    const fire = (): void => {
      const n = innerWidth < 640 ? Math.round(count / 2) : count;
      burst(36, 1, n); burst(cv.width - 36, -1, n);
      if (reduced) {
        ctx.clearRect(0, 0, cv.width, cv.height);
        for (const p of ps) { p.x += p.vx * 16; p.y += p.vy * 16 + 120; paint(p); }
        ps = []; return;
      }
      if (visible && !raf) raf = requestAnimationFrame(draw);
    };
    fireRef.current = fire;
    resize(); addEventListener('resize', resize);
    addEventListener('pointerdown', fire);
    const io = new IntersectionObserver(([e]: IntersectionObserverEntry[]) => {
      visible = e.isIntersecting;
      if (!visible) { cancelAnimationFrame(raf); raf = 0; }
      else if (ps.length && !raf) raf = requestAnimationFrame(draw);
    });
    io.observe(cv);
    const timer = reduced ? 0 : window.setTimeout(fire, 350);
    return () => { cancelAnimationFrame(raf); io.disconnect(); clearTimeout(timer);
      removeEventListener('resize', resize); removeEventListener('pointerdown', fire); };
  }, [count]);
  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', textAlign: 'center',
      background: 'radial-gradient(900px 600px at 50% 30%,#16203d,#0b0e14 65%)', color: '#e6e9f0' }}>
      <canvas ref={ref} aria-hidden="true"
        style={{ position: 'fixed', inset: 0, pointerEvents: 'none' }} />
      <div>
        <h1 style={{ fontSize: 'clamp(34px,7vw,60px)', margin: '0 0 10px' }}>五彩纸屑炮</h1>
        <p style={{ color: '#9fb0d0' }}>点击任意处，或按按钮——双炮齐发！</p>
        <button type="button" onClick={(): void => fireRef.current()}
          style={{ font: 'inherit', fontWeight: 700, border: 0, borderRadius: 999,
            padding: '14px 34px', cursor: 'pointer',
            background: 'linear-gradient(90deg,#ffd166,#ff5d8f)',
            boxShadow: '0 0 32px rgba(255,93,143,.55)' }}>🎉 发射！</button>
      </div>
    </div>
  );
}
