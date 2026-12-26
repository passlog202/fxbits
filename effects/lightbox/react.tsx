'use client';
import { useEffect, useRef, useState } from 'react';
const PICS=[['云端之城','在云海之上，灯火像星星落在人间。','#2745c9,#7a2ea0'],
 ['深海之光','潜到没有阳光的地方，自己发光。','#0e6e6e,#0a2e4d'],
 ['大漠孤烟','风沙里也有方向。','#c2410c,#7c2d12']];
export default function Lightbox() {
  const [open, setOpen] = useState(-1);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (open < 0) return;
    document.body.style.overflow = 'hidden'; closeRef.current?.focus();
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(-1); };
    document.addEventListener('keydown', esc);
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', esc); }; }, [open]);
  return (<>
    <style>{`.fx-thumbs{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
      .fx-thumbs button{height:190px;border:0;border-radius:18px;cursor:zoom-in;padding:20px;box-sizing:border-box;
        display:flex;align-items:flex-end;color:#fff;font-size:19px;font-weight:800;text-align:left;
        transition:transform .3s cubic-bezier(.2,.8,.3,1.2),box-shadow .3s}
      .fx-thumbs button:hover{transform:translateY(-5px) scale(1.015);box-shadow:0 24px 48px rgba(0,0,0,.5)}
      .fx-light{position:fixed;inset:0;z-index:80;display:grid;place-items:center;padding:22px;box-sizing:border-box;
        background:rgba(5,8,14,.86);backdrop-filter:blur(10px);opacity:0;pointer-events:none;transition:opacity .3s}
      .fx-light.open{opacity:1;pointer-events:auto}
      .fx-light figure{margin:0;width:min(880px,94vw);height:min(560px,78vh);border-radius:24px;padding:36px;
        box-sizing:border-box;display:flex;flex-direction:column;justify-content:flex-end;
        transform:scale(.92) translateY(16px);transition:transform .38s cubic-bezier(.2,.9,.3,1.25)}
      .fx-light.open figure{transform:none}
      .fx-light b{font-size:38px;display:block;margin-bottom:10px}
      .fx-light span{color:rgba(235,240,255,.9);line-height:1.7}
      .fx-light .close{position:absolute;top:22px;right:22px;width:46px;height:46px;border-radius:50%;cursor:pointer;
        border:1px solid rgba(255,255,255,.35);background:rgba(10,14,24,.5);color:#fff;font-size:20px}
      @media (prefers-reduced-motion: reduce){.fx-light,.fx-light figure,.fx-thumbs button{transition:none}}`}</style>
    <div className="fx-thumbs">
      {PICS.map(([t, , g], i) => <button key={t} onClick={() => setOpen(i)}
        style={{ background: `linear-gradient(150deg,${g})` }}>{t}</button>)}
    </div>
    <div className={`fx-light${open >= 0 ? ' open' : ''}`} role="dialog" aria-modal="true" aria-label="图片预览"
      onClick={e => { if (e.target === e.currentTarget) setOpen(-1); }}>
      {open >= 0 && <figure style={{ background: `linear-gradient(150deg,${PICS[open][2]})` }}>
        <b>{PICS[open][0]}</b><span>{PICS[open][1]}</span></figure>}
      <button ref={closeRef} className="close" aria-label="关闭" onClick={() => setOpen(-1)}>✕</button>
    </div></>);
}
