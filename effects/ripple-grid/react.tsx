'use client';
import { useEffect, useRef } from 'react';

type Ripple = { x: number; y: number; t0: number; hue: number };

export default function RippleGrid({ speed = 340 }: { speed?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, cols = 0, rows = 0, gap = 28, raf = 0, visible = true;
    let mx = -9999, my = -9999;
    const ripples: Ripple[] = [];

    const draw = (now: number): void => {
      ctx.clearRect(0, 0, W, H);
      const diag = Math.hypot(W, H);
      for (let i = ripples.length - 1; i >= 0; i--)
        if ((now - ripples[i].t0) / 1000 * speed > diag) ripples.splice(i, 1);
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const x = c * gap, y = r * gap;
        let glow = 0, hue = 222;
        const hd = Math.hypot(x - mx, y - my);
        if (hd < 130) glow = Math.max(glow, (1 - hd / 130) * 0.55);
        for (const rp of ripples) {
          const radius = (now - rp.t0) / 1000 * speed;
          const d = Math.abs(Math.hypot(x - rp.x, y - rp.y) - radius);
          const v = Math.exp(-d * d / 900) * Math.max(0, 1 - radius / diag);
          if (v > glow) { glow = v; hue = rp.hue; }
        }
        ctx.beginPath();
        ctx.arc(x, y, 1.4 + glow * 3.4, 0, 7);
        ctx.fillStyle = glow > 0.04
          ? `hsla(${hue},95%,${62 + glow * 22}%,${0.25 + glow * 0.75})`
          : 'rgba(120,140,190,.28)';
        ctx.fill();
      }
      if (visible && !reduced) raf = requestAnimationFrame(draw);
    };
    const resize = (): void => {
      const dpr = Math.min(devicePixelRatio || 1, innerWidth < 640 ? 1 : 1.5);
      W = innerWidth; H = innerHeight; gap = W < 640 ? 36 : 28;
      cv.width = W * dpr; cv.height = H * dpr;
      cv.style.width = `${W}px`; cv.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(W / gap) + 1; rows = Math.ceil(H / gap) + 1;
      if (reduced) draw(performance.now());
    };
    resize();
    addEventListener('resize', resize);
    if (reduced) return () => removeEventListener('resize', resize);

    const onMove = (e: PointerEvent): void => { mx = e.clientX; my = e.clientY; };
    const onDown = (e: PointerEvent): void => {
      ripples.push({ x: e.clientX, y: e.clientY, t0: performance.now(),
        hue: 190 + Math.random() * 140 });
      if (ripples.length > 6) ripples.shift();
    };
    raf = requestAnimationFrame(draw);
    addEventListener('pointermove', onMove, { passive: true });
    addEventListener('pointerdown', onDown);
    const demo = window.setTimeout(() => {
      ripples.push({ x: W / 2, y: H / 2, t0: performance.now(), hue: 262 });
    }, 350);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    });
    io.observe(cv);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(demo);
      io.disconnect();
      removeEventListener('resize', resize);
      removeEventListener('pointermove', onMove);
      removeEventListener('pointerdown', onDown);
    };
  }, [speed]);

  return <canvas ref={ref} aria-hidden="true"
    style={{ position: 'fixed', inset: 0, cursor: 'pointer', touchAction: 'manipulation' }} />;
}
