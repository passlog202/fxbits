'use client';
import { useEffect, useRef } from 'react';
export default function SpotlightGrid({ size = 44 }: { size?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (!matchMedia('(pointer:fine)').matches) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const move = (e: PointerEvent) => {
      el.style.setProperty('--mx', e.clientX + 'px');
      el.style.setProperty('--my', e.clientY + 'px'); };
    addEventListener('pointermove', move);
    return () => removeEventListener('pointermove', move);
  }, []);
  return <div ref={ref} aria-hidden="true" style={{ position:'fixed', inset:0, zIndex:-1,
    background:`radial-gradient(480px circle at var(--mx,50%) var(--my,50%),rgba(79,124,255,.28),transparent 65%),linear-gradient(rgba(140,165,220,.13) 1px,transparent 1px),linear-gradient(90deg,rgba(140,165,220,.13) 1px,transparent 1px)`,
    backgroundSize:`auto,${size}px ${size}px,${size}px ${size}px` }} />;
}
