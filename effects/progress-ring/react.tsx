'use client';
import { useEffect, useRef } from 'react';
export default function ProgressRing({ target = 86, duration = 1600 }:
  { target?: number; duration?: number }) {
  const barRef = useRef<SVGCircleElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const bar = barRef.current, pct = pctRef.current; if (!bar || !pct) return;
    const C = 2 * Math.PI * 80;
    bar.style.strokeDasharray = String(C);
    const render = (p: number) => {
      bar.style.strokeDashoffset = String(C * (1 - p * target / 100));
      pct.textContent = String(Math.round(p * target)); };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { render(1); return; }
    let raf = 0; const t0 = performance.now();
    const frame = (t: number) => { const p = Math.min(1, (t - t0) / duration);
      render(1 - Math.pow(1 - p, 3));
      if (p < 1) raf = requestAnimationFrame(frame); };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return <div role="progressbar" aria-label="完成进度"
    style={{ position:'relative', width:180, height:180 }}>
    <svg width="180" height="180" viewBox="0 0 180 180" style={{ transform:'rotate(-90deg)' }}>
      <defs><linearGradient id="fx-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#4f7cff" /><stop offset="1" stopColor="#b45cff" />
      </linearGradient></defs>
      <circle cx="90" cy="90" r="80" fill="none" stroke="#1c2539" strokeWidth="13" />
      <circle ref={barRef} cx="90" cy="90" r="80" fill="none" stroke="url(#fx-grad)"
        strokeWidth="13" strokeLinecap="round" />
    </svg>
    <div style={{ position:'absolute', inset:0, display:'grid', placeItems:'center',
      fontSize:40, fontWeight:800, fontVariantNumeric:'tabular-nums' }}>
      <span><span ref={pctRef}>0</span><small style={{ fontSize:16, color:'#9aa4b5' }}>%</small></span>
    </div>
  </div>;
}
