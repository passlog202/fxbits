'use client';
import { useEffect, useRef } from 'react';
export default function LiquidGlassLens() {
  const stageRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const stage = stageRef.current, lens = lensRef.current;
    if (!stage || !lens) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let tx = stage.clientWidth / 2, ty = stage.clientHeight / 2, x = tx, y = ty, raf = 0;
    const place = () => { lens.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; };
    const loop = () => { x += (tx - x) * .16; y += (ty - y) * .16; place();
      if (Math.abs(tx - x) + Math.abs(ty - y) > .3) raf = requestAnimationFrame(loop); else raf = 0; };
    const onMove = (e: PointerEvent) => { const r = stage.getBoundingClientRect();
      tx = e.clientX - r.left; ty = e.clientY - r.top;
      if (reduced) { x = tx; y = ty; place(); } else if (!raf) raf = requestAnimationFrame(loop); };
    place(); stage.addEventListener('pointermove', onMove);
    return () => { stage.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf); };
  }, []);
  return (<>
    <style>{`.fx-stage{position:relative;width:min(680px,92vw);height:380px;border-radius:28px;overflow:hidden;
      background:linear-gradient(130deg,#16233f,#0e2a3a 45%,#2a1740);cursor:none;touch-action:none;color:#e6e9f0}
      .fx-blob{position:absolute;border-radius:50%;filter:blur(28px);opacity:.85}
      .fx-lens{position:absolute;left:0;top:0;width:190px;height:190px;border-radius:50%;pointer-events:none;
        background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.28),rgba(255,255,255,.05) 42%,transparent 62%);
        backdrop-filter:blur(1.5px) saturate(1.7) brightness(1.12);
        -webkit-backdrop-filter:blur(1.5px) saturate(1.7) brightness(1.12);
        border:1px solid rgba(255,255,255,.55);
        box-shadow:inset 10px 14px 24px rgba(255,255,255,.22),inset -14px -18px 28px rgba(120,180,255,.2),0 18px 44px rgba(0,0,0,.45)}
      @media (pointer:coarse){.fx-stage{cursor:auto}.fx-lens{width:150px;height:150px}}`}</style>
    <div className="fx-stage" ref={stageRef}>
      <div className="fx-blob" aria-hidden style={{ width:260,height:260,left:-40,top:-60,background:'#2f7bff' }} />
      <div className="fx-blob" aria-hidden style={{ width:220,height:220,right:-30,bottom:-70,background:'#ff5f9e' }} />
      <div style={{ position:'absolute',inset:0,display:'grid',placeContent:'center',textAlign:'center',padding:24 }}>
        <h1 style={{ margin:0,fontSize:'clamp(34px,7vw,58px)' }}>液态玻璃</h1>
        <p style={{ color:'#c7d2e6' }}>移动鼠标，透镜边缘弯出高光。</p>
      </div>
      <div className="fx-lens" ref={lensRef} aria-hidden />
    </div></>);
}
