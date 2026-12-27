'use client';
import { useEffect, useRef } from 'react';

const clamp = (v: number, a: number, b: number): number => Math.min(b, Math.max(a, v));

export default function ScrollZoomHero({ trackVh = 300 }: { trackVh?: number }) {
  const heroRef = useRef<HTMLElement>(null);
  const nextRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current, next = nextRef.current,
      glow = glowRef.current, bar = barRef.current, hint = hintRef.current;
    if (!hero || !next || !glow || !bar || !hint) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      hero.style.cssText = 'position:static;opacity:1;transform:none;filter:none';
      next.style.cssText = 'position:static;opacity:1;transform:none;pointer-events:auto';
      hint.style.display = 'none';
      return;
    }
    let ticking = false;
    const render = (): void => {
      ticking = false;
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? clamp(scrollY / max, 0, 1) : 0;
      const hp = clamp(p / 0.55, 0, 1);
      hero.style.transform = `scale(${1 + hp * 2.6}) translateY(${-hp * 40}px)`;
      hero.style.opacity = String(1 - hp);
      hero.style.filter = `blur(${hp * 10}px)`;
      glow.style.transform = `scale(${1 + p * 1.8})`;
      glow.style.opacity = String(1 - p * 0.55);
      const np = clamp((p - 0.45) / 0.45, 0, 1);
      next.style.opacity = String(np);
      next.style.transform = `translateY(${(1 - np) * 90}px) scale(${0.92 + 0.08 * np})`;
      next.style.pointerEvents = np > 0.6 ? 'auto' : 'none';
      bar.style.width = `${p * 100}%`;
      hint.style.opacity = p > 0.05 ? '0' : '1';
    };
    const onScroll = (): void => {
      if (!ticking) { ticking = true; requestAnimationFrame(render); }
    };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', render);
    render();
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', render);
    };
  }, []);

  const cards: { ic: string; t: string; d: string }[] = [
    { ic: '🚀', t: '极速上手', d: '复制单个文件即可运行,零依赖、零构建。' },
    { ic: '✨', t: '视觉拉满', d: '发光、弹性、液态变形,每一个效果都值得截图。' },
    { ic: '♿', t: '无障碍友好', d: '全部尊重 prefers-reduced-motion,动效可关。' },
  ];
  return (
    <div style={{ background: '#0b0e14', color: '#e6e9f0',
      fontFamily: 'system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif' }}>
      <div ref={barRef} style={{ position: 'fixed', top: 0, left: 0, height: 3, width: 0, zIndex: 9,
        background: 'linear-gradient(90deg,#8ab4ff,#ff9ecb)',
        boxShadow: '0 0 12px rgba(138,180,255,.8)' }} />
      <div style={{ height: `${trackVh}vh` }}>
        <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden',
          display: 'grid', placeItems: 'center' }}>
          <div ref={glowRef} style={{ position: 'absolute', width: '70vmax', height: '70vmax',
            borderRadius: '50%', filter: 'blur(80px)', willChange: 'transform,opacity',
            background: 'radial-gradient(circle,rgba(90,120,255,.55),rgba(122,46,160,.25) 55%,transparent 70%)' }} />
          <section ref={heroRef} style={{ position: 'absolute', textAlign: 'center', padding: 20,
            willChange: 'transform,opacity,filter' }}>
            <p style={{ letterSpacing: '.4em', color: '#9aa3b8', margin: '0 0 8px' }}>F X B I T S</p>
            <h1 style={{ fontSize: 'clamp(52px,13vw,140px)', margin: 0, lineHeight: 1.05,
              fontWeight: 800, background: 'linear-gradient(100deg,#8ab4ff,#e6c8ff 55%,#ff9ecb)',
              WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
              filter: 'drop-shadow(0 0 34px rgba(120,140,255,.45))' }}>
              向下滚动<br />穿越光晕
            </h1>
            <p style={{ color: '#9aa3b8', margin: '14px 0 0' }}>大字随滚动放大淡出,下一段内容浮现</p>
          </section>
          <section ref={nextRef} style={{ position: 'absolute', textAlign: 'center', padding: 20,
            maxWidth: 880, opacity: 0, pointerEvents: 'none', willChange: 'transform,opacity' }}>
            <h2 style={{ fontSize: 'clamp(30px,5.5vw,50px)', margin: '0 0 12px',
              textShadow: '0 0 26px rgba(110,150,255,.55)' }}>欢迎来到下一段</h2>
            <p style={{ color: '#9aa3b8', margin: '0 0 28px' }}>
              Hero 缩放退场后,卡片组从下方升起接管画面。</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 16 }}>
              {cards.map((c) => (
                <div key={c.t} style={{ background: 'rgba(255,255,255,.045)',
                  border: '1px solid rgba(255,255,255,.1)', borderRadius: 18,
                  padding: 22, textAlign: 'left', boxShadow: '0 14px 40px rgba(0,0,0,.35)' }}>
                  <div style={{ fontSize: 30 }}>{c.ic}</div>
                  <b style={{ display: 'block', margin: '10px 0 6px', fontSize: 17 }}>{c.t}</b>
                  <span style={{ color: '#9aa3b8', fontSize: 14, lineHeight: 1.6 }}>{c.d}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
      <div ref={hintRef} style={{ position: 'fixed', bottom: 22, left: '50%',
        transform: 'translateX(-50%)', color: '#9aa3b8', fontSize: 13,
        letterSpacing: '.3em', transition: 'opacity .4s' }}>向 下 滚 动 ↓</div>
    </div>
  );
}
