'use client';
import { useEffect, useRef } from 'react';
export default function ReadingProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { const bar = ref.current; if (!bar) return;
    let ticking = false;
    const update = () => { const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`; ticking = false; };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    addEventListener('scroll', onScroll, { passive: true }); update();
    return () => removeEventListener('scroll', onScroll); }, []);
  return <div ref={ref} aria-hidden="true" style={{ position:'fixed', top:0, left:0, height:3,
    width:'100%', zIndex:50, transformOrigin:'0 50%', transform:'scaleX(0)',
    background:'linear-gradient(90deg,#4f7cff,#b45cff)' }} />;
}
