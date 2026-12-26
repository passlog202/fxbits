'use client';
import { useCallback, useEffect, useRef } from 'react';
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@$<>*+=';
export default function TextScramble({ text = 'DECODE 成功' }: { text?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const timer = useRef<number>(0);
  const play = useCallback(() => {
    const el = ref.current; if (!el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = text; return; }
    clearInterval(timer.current); let frame = 0;
    timer.current = window.setInterval(() => {
      const locked = Math.floor(frame / 3);
      el.innerHTML = [...text].map((c, i) =>
        c === ' ' || i < locked ? c :
        `<span style="color:#4f7cff;opacity:.75">${GLYPHS[Math.random() * GLYPHS.length | 0]}</span>`).join('');
      if (locked >= text.length) { clearInterval(timer.current); el.textContent = text; }
      frame++;
    }, 34);
  }, [text]);
  useEffect(() => { play(); return () => clearInterval(timer.current); }, [play]);
  return <span ref={ref} aria-label={text} onPointerEnter={play} onClick={play}
    style={{ fontFamily: 'ui-monospace,Menlo,Consolas,monospace', fontWeight: 800, cursor: 'pointer' }}>{text}</span>;
}
