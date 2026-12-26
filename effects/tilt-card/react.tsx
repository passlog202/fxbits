'use client';

import { useRef, type ReactNode, type PointerEvent } from 'react';

type Props = { children: ReactNode; maxTilt?: number };

export default function TiltCard({ children, maxTilt = 10 }: Props) {
  const ref = useRef<HTMLElement>(null);
  const onMove = (e: PointerEvent) => {
    const el = ref.current; if (!el) return;
    if (!matchMedia('(pointer:fine)').matches) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.style.transform = `rotateY(${(px - .5) * maxTilt * 2}deg) rotateX(${(.5 - py) * maxTilt * 2}deg)`;
    el.style.setProperty('--mx', px * 100 + '%');
    el.style.setProperty('--my', py * 100 + '%');
  };
  return (
    <div style={{ perspective: 900 }}>
      <section ref={ref} onPointerMove={onMove}
        onPointerLeave={() => { if (ref.current) ref.current.style.transform = ''; }}
        style={{ position: 'relative', overflow: 'hidden', borderRadius: 20, padding: 26,
                 transition: 'transform .25s ease', willChange: 'transform',
                 background: 'linear-gradient(150deg,#1c2a52,#3b1d5e 60%,#0d3f3f)',
                 border: '1px solid rgba(255,255,255,.18)' }}>
        {children}
      </section>
    </div>
  );
}
