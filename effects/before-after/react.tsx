'use client';
import { useRef, type PointerEvent, type KeyboardEvent } from 'react';
export default function BeforeAfterSlider() {
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const setPct = (p: number) => { const el = ref.current; if (!el) return;
    const v = Math.min(100, Math.max(0, p));
    el.style.setProperty('--pos', v + '%');
    el.setAttribute('aria-valuenow', String(Math.round(v))); };
  const fromX = (clientX: number) => { const r = ref.current!.getBoundingClientRect();
    setPct((clientX - r.left) / r.width * 100); };
  const down = (e: PointerEvent) => { dragging.current = true;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId); fromX(e.clientX); };
  const move = (e: PointerEvent) => { if (dragging.current) fromX(e.clientX); };
  const key = (e: KeyboardEvent) => {
    const now = +(ref.current?.getAttribute('aria-valuenow') ?? 50);
    if (e.key === 'ArrowLeft') setPct(now - 4);
    if (e.key === 'ArrowRight') setPct(now + 4); };
  return (<>
    <style>{`.fx-ba{position:relative;aspect-ratio:16/10;border-radius:22px;overflow:hidden;
        border:1px solid #26304a;touch-action:none;cursor:ew-resize;user-select:none;--pos:50%}
      .fx-ba .layer{position:absolute;inset:0;display:grid;place-items:center;
        font-size:clamp(26px,6vw,44px);font-weight:800;letter-spacing:.06em}
      .fx-ba .after{background:radial-gradient(480px 320px at 25% 20%,rgba(255,209,102,.9),transparent 60%),
          radial-gradient(560px 400px at 85% 90%,rgba(47,212,196,.85),transparent 62%),
          linear-gradient(140deg,#4f7cff,#7a2ea0)}
      .fx-ba .before{background:linear-gradient(140deg,#3a4358,#202838);color:#8b96ad;
        clip-path:inset(0 calc(100% - var(--pos)) 0 0)}
      .fx-ba .handle{position:absolute;top:0;bottom:0;left:var(--pos);width:3px;margin-left:-1.5px;
        background:#fff;box-shadow:0 0 16px rgba(0,0,0,.55)}
      .fx-ba .knob{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);
        width:44px;height:44px;border-radius:50%;background:#fff;color:#26304a;
        display:grid;place-items:center;font-size:17px;font-weight:800}
      .fx-ba .tag{position:absolute;top:16px;padding:5px 13px;border-radius:999px;font-size:13px;
        font-weight:700;background:rgba(5,8,14,.55)}
      .fx-ba .tag.l{left:16px}.fx-ba .tag.r{right:16px}`}</style>
    <div className="fx-ba" ref={ref} role="slider" aria-label="前后对比位置"
      aria-valuemin={0} aria-valuemax={100} aria-valuenow={50} tabIndex={0}
      onPointerDown={down} onPointerMove={move}
      onPointerUp={() => dragging.current = false} onKeyDown={key}>
      <div className="layer after">AFTER</div>
      <div className="layer before">BEFORE</div>
      <span className="tag l">处理前</span><span className="tag r">处理后</span>
      <div className="handle"><span className="knob">⇔</span></div>
    </div></>);
}
