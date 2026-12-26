'use client';
import { useEffect, useRef, type ReactNode } from 'react';
export default function ParallaxBanner({ children, speed = .35 }: { children: ReactNode; speed?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { const bg = ref.current; if (!bg) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let ticking = false;
    const onScroll = () => { if (ticking) return; ticking = true;
      requestAnimationFrame(() => { bg.style.transform = `translateY(${scrollY * speed}px)`; ticking = false; }); };
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll); }, [speed]);
  return <div style={{ position:'relative', height:'72vh', overflow:'hidden', display:'grid', placeItems:'center' }}>
    <div ref={ref} aria-hidden="true" style={{ position:'absolute', inset:'-18% 0', zIndex:-1,
      willChange:'transform', background:'linear-gradient(160deg,#2745c9,#7a2ea0 55%,#0e6e6e)' }} />
    {children}</div>;
}
