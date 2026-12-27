'use client';
import { useEffect, useRef } from 'react';

export default function TextMorph({
  words = ['创造', '设计', '代码', '未来', '梦想', '星辰'],
  holdMs = 1600,
  morphMs = 1100,
}: {
  words?: string[];
  holdMs?: number;
  morphMs?: number;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const aRef = useRef<HTMLSpanElement>(null);
  const bRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const stage = stageRef.current, a = aRef.current, b = bRef.current;
    if (!stage || !a || !b) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      stage.style.filter = 'none';
      return;
    }
    let idx = 0, raf = 0, visible = true;
    let phase: 'hold' | 'morph' = 'hold';
    let t0 = performance.now();
    const ease = (t: number): number => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
    const setWord = (el: HTMLSpanElement, f: number): void => {
      el.style.opacity = String(Math.min(1, f * 1.6));
      el.style.filter = `blur(${Math.max(0, (1 - f) * 14)}px)`;
      el.style.transform = `scale(${0.82 + 0.18 * f})`;
    };
    const frame = (now: number): void => {
      const dt = now - t0;
      if (phase === 'hold') {
        setWord(a, 1); setWord(b, 0);
        if (dt >= holdMs) {
          phase = 'morph'; t0 = now;
          b.textContent = words[(idx + 1) % words.length];
        }
      } else {
        const f = ease(Math.min(1, dt / morphMs));
        setWord(a, 1 - f); setWord(b, f);
        if (dt >= morphMs) {
          idx = (idx + 1) % words.length;
          a.textContent = words[idx];
          phase = 'hold'; t0 = now;
        }
      }
      if (visible) raf = requestAnimationFrame(frame);
    };
    const skip = (): void => { if (phase === 'hold') t0 = performance.now() - holdMs; };
    raf = requestAnimationFrame(frame);
    addEventListener('pointerdown', skip);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) { t0 = performance.now(); raf = requestAnimationFrame(frame); }
    });
    io.observe(stage);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener('pointerdown', skip);
    };
  }, [words, holdMs, morphMs]);

  const word: React.CSSProperties = {
    position: 'absolute', inset: 0, display: 'grid', placeItems: 'center',
    whiteSpace: 'nowrap', color: '#cfe0ff',
    textShadow: '0 0 26px rgba(110,150,255,.85),0 0 70px rgba(122,46,160,.6)',
  };
  return (
    <>
      <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
        <defs>
          <filter id="fx-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="b" />
            <feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" />
          </filter>
        </defs>
      </svg>
      <div
        ref={stageRef}
        style={{
          position: 'relative', height: '1.35em', lineHeight: 1.35,
          fontSize: 'clamp(64px,15vw,150px)', fontWeight: 800, filter: 'url(#fx-goo)',
          fontFamily: 'system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif',
        }}
      >
        <span ref={aRef} style={word}>{words[0]}</span>
        <span ref={bRef} style={{ ...word, opacity: 0 }} />
      </div>
    </>
  );
}
