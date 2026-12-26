'use client';
import { useRef, type PointerEvent, type ReactNode } from 'react';
export default function MagneticButton({ children, pull = .35 }: { children: ReactNode; pull?: number }) {
  const ref = useRef<HTMLButtonElement>(null);
  const ok = () => matchMedia('(pointer:fine)').matches &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const move = (e: PointerEvent) => { const el = ref.current; if (!el || !ok()) return;
    const r = el.getBoundingClientRect();
    el.style.transition = 'transform .12s ease-out';
    el.style.transform = `translate(${(e.clientX-(r.left+r.width/2))*pull}px,${(e.clientY-(r.top+r.height/2))*pull}px)`; };
  const leave = () => { const el = ref.current; if (!el) return;
    el.style.transition = 'transform .45s cubic-bezier(.2,.9,.3,1.6)'; el.style.transform = ''; };
  return <button ref={ref} onPointerMove={move} onPointerLeave={leave}
    style={{ padding:'18px 44px', borderRadius:999, fontSize:17, fontWeight:700, cursor:'pointer',
      color:'#e6e9f0', background:'#161d2e', border:'1px solid #3a4a73', willChange:'transform' }}>{children}</button>;
}
