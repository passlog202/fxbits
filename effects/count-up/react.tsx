'use client';
import { useEffect, useRef } from 'react';
export default function CountUp({ target = 128000, duration = 1600 }: { target?: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = target.toLocaleString(); return; }
    let raf = 0; const t0 = performance.now();
    const frame = (t: number) => { const p = Math.min(1, (t - t0) / duration);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString();
      if (p < 1) raf = requestAnimationFrame(frame); };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return <span ref={ref} style={{ fontVariantNumeric: 'tabular-nums' }}>0</span>;
}
