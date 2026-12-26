'use client';
import { useEffect, useRef, useState } from 'react';
const SLIDES=[['云端之城','在云海之上，灯火像星星落在人间。','#2745c9,#7a2ea0'],
 ['深海之光','潜到没有阳光的地方，自己发光。','#0e6e6e,#0a2e4d'],
 ['大漠孤烟','风沙里也有方向。','#c2410c,#7c2d12'],
 ['林间晨雾','第一缕光穿过树冠的时候。','#15803d,#052e16']];
export default function Carousel({ interval = 3800 }: { interval?: number }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (k: number) => setI(((k % SLIDES.length) + SLIDES.length) % SLIDES.length);
  useEffect(() => { if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI(v => (v + 1) % SLIDES.length), interval);
    return () => clearInterval(t); }, [paused, interval]);
  return (<>
    <style>{`.fx-car{position:relative;width:min(760px,94vw);border-radius:24px;overflow:hidden;
      border:1px solid #2c3a58;box-shadow:0 30px 70px rgba(0,0,0,.5)}
      .fx-car .track{display:flex;transition:transform .65s cubic-bezier(.3,.8,.25,1)}
      .fx-car figure{flex:0 0 100%;height:400px;margin:0;display:flex;flex-direction:column;
        justify-content:flex-end;padding:34px;box-sizing:border-box}
      .fx-car b{font-size:32px;display:block;margin-bottom:8px}
      .fx-car span{color:rgba(235,240,255,.88);line-height:1.65}
      .fx-car .arrow{position:absolute;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:50%;
        border:1px solid rgba(255,255,255,.3);background:rgba(10,14,24,.45);color:#fff;font-size:20px;cursor:pointer;backdrop-filter:blur(8px)}
      .fx-car .prev{left:16px}.fx-car .next{right:16px}
      .fx-car .dots{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);display:flex;gap:8px}
      .fx-car .dots button{width:9px;height:9px;border-radius:99px;border:0;padding:0;cursor:pointer;
        background:rgba(255,255,255,.4);transition:width .35s,background .35s}
      .fx-car .dots button.on{width:28px;background:#fff}
      @media (prefers-reduced-motion: reduce){.fx-car .track,.fx-car .dots button{transition:none}}`}</style>
    <div className="fx-car" role="region" aria-roledescription="轮播" aria-label="精选图片"
      onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="track" style={{ transform: `translateX(-${i * 100}%)` }}>
        {SLIDES.map(([t, s, g]) => <figure key={t} style={{ background: `linear-gradient(150deg,${g})` }}>
          <b>{t}</b><span>{s}</span></figure>)}
      </div>
      <button className="arrow prev" aria-label="上一张" onClick={() => go(i - 1)}>‹</button>
      <button className="arrow next" aria-label="下一张" onClick={() => go(i + 1)}>›</button>
      <div className="dots">{SLIDES.map((s, k) => <button key={s[0]} aria-label={`第 ${k + 1} 张`}
        className={k === i ? 'on' : ''} onClick={() => go(k)} />)}</div>
    </div></>);
}
