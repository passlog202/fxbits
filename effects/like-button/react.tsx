'use client';
import { useState } from 'react';
export default function LikeButton({ initial = 128 }: { initial?: number }) {
  const [liked, setLiked] = useState(false);
  const [parts, setParts] = useState<{id:number;dx:number;dy:number;c:string}[]>([]);
  const COLORS = ['#ff4d7e','#ffb3c6','#ffd166','#b45cff'];
  const toggle = () => { const next = !liked; setLiked(next);
    if (next && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const born = Array.from({length:10},(_,k)=>{ const a=Math.random()*6.28, d=26+Math.random()*26;
        return { id: Date.now()+k, dx: Math.cos(a)*d, dy: Math.sin(a)*d, c: COLORS[k%4] }; });
      setParts(born); setTimeout(()=>setParts([]), 650); } };
  return (<>
    <style>{`.fx-like{position:relative;display:inline-flex;align-items:center;gap:10px;cursor:pointer;padding:14px 26px;border-radius:999px;border:1px solid #2a3550;background:#121722;color:#c8d0de;font-size:16px;font-weight:600}
      .fx-like svg{width:24px;height:24px;fill:none;stroke:#8b96ab;stroke-width:2}
      .fx-like.on{border-color:#5b2b3d;background:#1d1220;color:#ffb3c6}
      .fx-like.on svg{fill:#ff4d7e;stroke:#ff4d7e;animation:fx-pop .45s cubic-bezier(.2,1.6,.4,1)}
      @keyframes fx-pop{0%{transform:scale(.6)}55%{transform:scale(1.35)}100%{transform:scale(1)}}
      .fx-like i{position:absolute;left:38px;top:50%;width:6px;height:6px;border-radius:50%;pointer-events:none;animation:fx-burst .6s ease-out forwards}
      @keyframes fx-burst{to{transform:translate(var(--dx),var(--dy)) scale(.2);opacity:0}}
      @media (prefers-reduced-motion: reduce){.fx-like *{animation:none!important}}`}</style>
    <button className={'fx-like'+(liked?' on':'')} aria-pressed={liked} onClick={toggle}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.9-10-9.2C.4 8.6 2.3 5 5.8 5c2 0 3.4 1.1 4.2 2.4h4C14.8 6.1 16.2 5 18.2 5c3.5 0 5.4 3.6 3.8 6.8C19.5 16.1 12 21 12 21z"/></svg>
      <span>喜欢</span><b>{initial + (liked?1:0)}</b>
      {parts.map(p=><i key={p.id} style={{background:p.c,'--dx':p.dx+'px','--dy':p.dy+'px'} as React.CSSProperties}/>)}
    </button></>);
}
