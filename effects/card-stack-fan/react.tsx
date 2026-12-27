'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';

type CardData = { title: string; sub: string; from: string; to: string };

const DATA: CardData[] = [
  { title: '极光', sub: '光晕在深空里缓慢呼吸', from: '#2745c9', to: '#7a2ea0' },
  { title: '星座', sub: '星点彼此找到同伴', from: '#0e4d6e', to: '#38bdf8' },
  { title: '地球', sub: '一万个点拼出星球', from: '#14532d', to: '#22c55e' },
  { title: '光束', sub: '数据沿曲线奔涌', from: '#7c2d12', to: '#f59e0b' },
  { title: '霓虹', sub: '粉紫夜色不打烊', from: '#831843', to: '#f472b6' },
  { title: '深海', sub: '青蓝之下藏着光', from: '#155e75', to: '#2dd4bf' },
];

export default function CardStackFan({ threshold = 110 }: { threshold?: number }) {
  const [order, setOrder] = useState<number[]>(DATA.map((_, i) => i));
  const [dragX, setDragX] = useState<number | null>(null);
  const [fly, setFly] = useState<number>(0);
  const drag = useRef<{ x: number; t: number; dx: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduced = useRef<boolean>(false);
  useEffect(() => {
    reduced.current =
      matchMedia('(prefers-reduced-motion: reduce)').matches;
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, []);
  const fling = useCallback((dir: number): void => {
    if (fly !== 0) return;
    setFly(dir); setDragX(null);
    timer.current = setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]]);
      setFly(0);
    }, reduced.current ? 30 : 450);
  }, [fly]);
  const down = (e: ReactPointerEvent<HTMLDivElement>): void => {
    if (fly !== 0) return;
    drag.current = { x: e.clientX, t: performance.now(), dx: 0 };
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragX(0);
  };
  const move = (e: ReactPointerEvent<HTMLDivElement>): void => {
    if (!drag.current) return;
    drag.current.dx = e.clientX - drag.current.x;
    setDragX(drag.current.dx);
  };
  const release = (): void => {
    if (!drag.current) return;
    const dt = performance.now() - drag.current.t;
    const vel = drag.current.dx / Math.max(dt, 1);
    const dx = drag.current.dx;
    drag.current = null;
    if (Math.abs(dx) > threshold || Math.abs(vel) > 0.55) fling(dx < 0 ? -1 : 1);
    else setDragX(null);
  };
  return (
    <div style={{ textAlign: 'center' }}>
      <div aria-label="可拖拽的卡片堆" style={{
        position: 'relative', width: 'min(320px,80vw)', height: 420, margin: '0 auto',
      }}>
        {order.map((idx, i) => {
          const d = DATA[idx];
          const isTop = i === 0;
          const transform = isTop && fly !== 0
            ? `translate(${fly * 75}vw,-40px) rotate(${fly * 24}deg)`
            : isTop && dragX !== null
              ? `translate(${dragX}px,0) rotate(${dragX * 0.06}deg)`
              : `translate(${i * 7}px,${i * 10}px) rotate(${i * 3.2}deg) scale(${1 - i * 0.035})`;
          return (
            <div key={idx} className="fx-stack-card"
              onPointerDown={isTop ? down : undefined}
              onPointerMove={isTop ? move : undefined}
              onPointerUp={isTop ? release : undefined}
              onPointerCancel={isTop ? release : undefined}
              style={{
                position: 'absolute', inset: 0, borderRadius: 24, padding: 26,
                display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
                gap: 8, textAlign: 'left', color: '#fff', zIndex: order.length - i,
                cursor: isTop ? 'grab' : 'default', touchAction: 'none',
                userSelect: 'none', willChange: 'transform', transform,
                border: '1px solid rgba(255,255,255,.25)',
                boxShadow: '0 26px 60px rgba(0,0,0,.55)',
                background:
                  'radial-gradient(120% 90% at 20% 0%,rgba(255,255,255,.38),transparent 55%),' +
                  `linear-gradient(155deg,${d.from},${d.to})`,
                transition: isTop && dragX !== null
                  ? 'none'
                  : 'transform .55s cubic-bezier(.2,1.6,.36,1)',
                fontFamily: 'system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif',
              }}>
              <i style={{
                width: 52, height: 52, borderRadius: 16, marginBottom: 'auto',
                background: 'rgba(255,255,255,.22)',
                border: '1px solid rgba(255,255,255,.45)',
              }} />
              <em style={{ fontStyle: 'normal', fontSize: 13, letterSpacing: '.2em',
                color: 'rgba(255,255,255,.7)' }}>FXBITS 0{idx + 1}</em>
              <b style={{ fontSize: 30 }}>{d.title}</b>
              <span style={{ color: 'rgba(255,255,255,.85)', lineHeight: 1.6 }}>{d.sub}</span>
            </div>
          );
        })}
      </div>
      <button type="button" onClick={() => fling(Math.random() < 0.5 ? -1 : 1)}
        style={{
          marginTop: 30, padding: '11px 26px', borderRadius: 999, cursor: 'pointer',
          background: 'rgba(56,140,255,.16)', color: '#cfe2ff', fontSize: 15,
          border: '1px solid rgba(125,211,252,.55)',
        }}>甩出顶卡 →</button>
      <style>{`@media (prefers-reduced-motion: reduce){
        .fx-stack-card{transition:none!important}}`}</style>
    </div>
  );
}
