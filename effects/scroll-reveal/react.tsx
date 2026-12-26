'use client';
import { useEffect, useRef, type ReactNode } from 'react';
export default function ScrollReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { const el = ref.current; if (!el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.style.opacity='1'; el.style.transform='none'; return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) {
      el.style.opacity='1'; el.style.transform='none'; io.disconnect(); } }, { threshold: .18 });
    io.observe(el); return () => io.disconnect(); }, []);
  return <div ref={ref} style={{ opacity:0, transform:'translateY(28px)',
    transition:'opacity .7s ease,transform .7s cubic-bezier(.2,.7,.2,1)' }}>{children}</div>;
}
