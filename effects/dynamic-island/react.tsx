'use client';
import { useEffect, useRef, useState } from 'react';

const SIZES: { w: string; h: number; r: number }[] = [
  { w: 'min(340px,88vw)', h: 76, r: 38 },
  { w: 'min(360px,92vw)', h: 92, r: 46 },
  { w: 'min(250px,80vw)', h: 64, r: 32 },
];
const EASE = 'cubic-bezier(.34,1.45,.4,1)';

export default function DynamicIsland({ autoMs = 4200 }: { autoMs?: number }) {
  const [s, setS] = useState<number>(0);
  const [left, setLeft] = useState<number>(299);
  const timer = useRef<number>(0);
  const reduced = useRef<boolean>(false);

  const arm = (): void => {
    window.clearInterval(timer.current);
    if (!reduced.current)
      timer.current = window.setInterval(() => setS((v) => (v + 1) % 3), autoMs);
  };

  useEffect(() => {
    reduced.current = matchMedia('(prefers-reduced-motion: reduce)').matches;
    arm();
    const tick = reduced.current ? 0
      : window.setInterval(() => setLeft((v) => (v > 0 ? v - 1 : 299)), 1000);
    return () => { window.clearInterval(timer.current); window.clearInterval(tick); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoMs]);

  const next = (): void => { setS((v) => (v + 1) % 3); arm(); };
  const clock = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
  const panel = (i: number): React.CSSProperties => ({
    position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', gap: 14,
    padding: '0 20px', pointerEvents: 'none',
    opacity: s === i ? 1 : 0,
    transform: s === i ? 'scale(1)' : 'scale(.82)',
    filter: s === i ? 'none' : 'blur(6px)',
    transition: `opacity .35s,transform .55s ${EASE},filter .35s`,
  });
  const meta: React.CSSProperties = { flex: 1, textAlign: 'left', minWidth: 0 };

  return (
    <div
      role="button" tabIndex={0} aria-label="灵动岛,点击切换状态"
      onClick={next}
      onKeyDown={(e: React.KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next(); }
      }}
      style={{
        position: 'fixed', top: 18, left: '50%', transform: 'translateX(-50%)', zIndex: 9,
        width: SIZES[s].w, height: SIZES[s].h, borderRadius: SIZES[s].r,
        background: '#000', border: '1px solid rgba(255,255,255,.14)', cursor: 'pointer',
        overflow: 'hidden', color: '#e6e9f0',
        boxShadow: '0 18px 50px rgba(0,0,0,.65),0 0 34px rgba(90,120,255,.25)',
        transition: `width .65s ${EASE},height .65s ${EASE},border-radius .65s ${EASE}`,
        fontFamily: 'system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif',
      }}
    >
      <style>{`
        @keyframes fx-spin{to{transform:rotate(360deg)}}
        @keyframes fx-prog{from{width:12%}to{width:88%}}
        @keyframes fx-eq{from{height:7px}to{height:28px}}
        @keyframes fx-ring{to{box-shadow:0 0 0 16px rgba(48,209,88,0)}}
        @keyframes fx-bob{from{transform:scale(1)}to{transform:scale(1.12)}}
        @media (prefers-reduced-motion: reduce){.fx-island *{animation:none!important;transition:none!important}}
      `}</style>
      <div className="fx-island">
        <div style={panel(0)}>
          <div style={{ width: 46, height: 46, borderRadius: 14, flex: 'none', display: 'grid',
            placeItems: 'center', fontSize: 22,
            background: 'linear-gradient(135deg,#ff5f9e,#7a2ea0 55%,#2745c9)',
            boxShadow: '0 0 18px rgba(255,95,158,.55)', animation: 'fx-spin 7s linear infinite' }}>🎵</div>
          <div style={meta}>
            <b style={{ display: 'block', fontSize: 15 }}>星夜飞行</b>
            <span style={{ fontSize: 12, color: '#9aa3b8' }}>霓虹乐队 · 正在播放</span>
            <div style={{ height: 4, borderRadius: 2, background: '#2a3040', marginTop: 7, overflow: 'hidden' }}>
              <i style={{ display: 'block', height: '100%', borderRadius: 2,
                background: 'linear-gradient(90deg,#ff5f9e,#8ab4ff)',
                animation: 'fx-prog 9s linear infinite alternate' }} />
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 3, height: 30 }}>
            {[0, 0.12, 0.24, 0.36, 0.48].map((d) => (
              <i key={d} style={{ width: 4, borderRadius: 2, background: '#30d158',
                boxShadow: '0 0 8px rgba(48,209,88,.8)',
                animation: `fx-eq .7s ease-in-out ${d}s infinite alternate` }} />
            ))}
          </div>
        </div>
        <div style={panel(1)}>
          <div style={{ width: 52, height: 52, borderRadius: '50%', flex: 'none', display: 'grid',
            placeItems: 'center', fontSize: 26,
            background: 'linear-gradient(135deg,#0e6e6e,#2745c9)',
            animation: 'fx-ring 1.4s ease-out infinite' }}>🦊</div>
          <div style={meta}>
            <b style={{ display: 'block', fontSize: 15 }}>小狐狸</b>
            <span style={{ fontSize: 12, color: '#9aa3b8' }}>来电 · 移动电话</span>
          </div>
          <div style={{ width: 46, height: 46, borderRadius: '50%', flex: 'none', display: 'grid',
            placeItems: 'center', fontSize: 20, background: '#ff453a', transform: 'rotate(135deg)' }}>📞</div>
          <div style={{ width: 46, height: 46, borderRadius: '50%', flex: 'none', display: 'grid',
            placeItems: 'center', fontSize: 20, background: '#30d158',
            animation: 'fx-bob 1s ease-in-out infinite alternate' }}>📞</div>
        </div>
        <div style={panel(2)}>
          <span style={{ fontSize: 24 }}>⏱️</span>
          <span style={{ fontSize: 30, fontWeight: 700, color: '#ffb340',
            fontVariantNumeric: 'tabular-nums', textShadow: '0 0 16px rgba(255,179,64,.7)' }}>{clock}</span>
          <span style={{ marginLeft: 'auto', fontSize: 20, color: '#ffb340' }}>⏸</span>
        </div>
      </div>
    </div>
  );
}
