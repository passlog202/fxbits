'use client';
import { useEffect, useRef } from 'react';

type Col = { x: number; y: number; sp: number; len: number; ch: string[] };
const GLYPHS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘｱﾎﾃﾏｹﾒｴｶｷﾑﾕﾗｾﾈｽﾀﾇﾇﾍﾔﾖﾙﾚﾛﾝ';

export default function MatrixRain({ speed = 1 }: { speed?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext('2d')!;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cols: Col[] = [], raf = 0, visible = true, last = 0;
    let mx = -999, my = -999, cell = 18;
    const rnd = (): string => GLYPHS[Math.random() * GLYPHS.length | 0];
    const make = (x: number): Col => ({ x, y: Math.random() * -cv.height,
      sp: (2.2 + Math.random() * 4.6) * speed,
      len: (innerWidth < 640 ? 9 : 13) + Math.random() * 14 | 0,
      ch: Array.from({ length: 30 }, rnd) });
    const resize = (): void => {
      cv.width = innerWidth; cv.height = innerHeight;
      cell = innerWidth < 640 ? 22 : 18;
      cols = Array.from({ length: Math.ceil(cv.width / cell) },
        (_: unknown, i: number): Col => make(i * cell));
    };
    const frame = (t: number): void => {
      raf = 0;
      if (t - last < 33) { if (visible && !reduced) raf = requestAnimationFrame(frame); return; }
      last = t;
      ctx.fillStyle = '#05080a'; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.font = cell + 'px ui-monospace,Menlo,Consolas,monospace';
      ctx.textBaseline = 'top';
      for (const c of cols) {
        const near = Math.abs(c.x + cell / 2 - mx) < 150;
        c.y += c.sp * (near ? 2.1 : 1);
        if (c.y - c.len * cell > cv.height) Object.assign(c, make(c.x), { y: -cell });
        if (Math.random() < .5) c.ch[Math.random() * c.ch.length | 0] = rnd();
        for (let i = 0; i < c.len; i++) {
          const y = c.y - i * cell;
          if (y < -cell || y > cv.height) continue;
          const hot = near && Math.abs(y - my) < 170;
          if (i === 0) { ctx.fillStyle = '#f2fff5'; ctx.shadowColor = '#2ee678'; ctx.shadowBlur = 14; }
          else {
            const a = 1 - i / c.len;
            ctx.shadowBlur = hot ? 12 : 0; ctx.shadowColor = '#2ee678';
            ctx.fillStyle = hot ? `rgba(190,255,215,${.35 + a * .65})`
              : `rgba(46,${170 + a * 60 | 0},110,${a * .9})`;
          }
          ctx.fillText(c.ch[i % c.ch.length], c.x, y);
        }
        ctx.shadowBlur = 0;
      }
      if (visible && !reduced) raf = requestAnimationFrame(frame);
    };
    const onMove = (e: PointerEvent): void => { mx = e.clientX; my = e.clientY; };
    const onLeave = (): void => { mx = my = -999; };
    resize();
    if (reduced) { for (const c of cols) c.y = Math.random() * cv.height; frame(performance.now() + 40); }
    else {
      raf = requestAnimationFrame(frame);
      addEventListener('resize', resize);
      addEventListener('pointermove', onMove);
      addEventListener('pointerleave', onLeave);
    }
    const io = new IntersectionObserver(([e]: IntersectionObserverEntry[]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf); raf = 0;
      if (visible && !reduced) raf = requestAnimationFrame(frame);
    });
    io.observe(cv);
    return () => { cancelAnimationFrame(raf); io.disconnect();
      removeEventListener('resize', resize);
      removeEventListener('pointermove', onMove);
      removeEventListener('pointerleave', onLeave); };
  }, [speed]);
  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', textAlign: 'center',
      background: '#05080a', color: '#d8ffe2', overflow: 'hidden' }}>
      <canvas ref={ref} aria-hidden="true" style={{ position: 'fixed', inset: 0 }} />
      <div style={{ position: 'relative', pointerEvents: 'none' }}>
        <h1 style={{ fontSize: 'clamp(38px,8vw,72px)', margin: 0, letterSpacing: '.18em',
          color: '#eaffef', textShadow: '0 0 18px rgba(46,230,120,.9),0 0 60px rgba(46,230,120,.5)' }}>代码雨</h1>
        <p style={{ color: '#8fe6ae', textShadow: '0 0 12px rgba(46,230,120,.7)' }}>
          移动鼠标划过雨幕，字符会被点亮并加速坠落</p>
      </div>
    </div>
  );
}
