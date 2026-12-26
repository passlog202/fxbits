'use client';
import { useState } from 'react';
const LABELS = ['','很差','较差','还行','不错','超棒'];
export default function RatingStars() {
  const [locked, setLocked] = useState(0); const [hover, setHover] = useState(0);
  const shown = hover || locked;
  return (<>
    <style>{`.fx-stars{display:inline-flex;gap:6px}
      .fx-stars button{background:none;border:0;cursor:pointer;padding:4px;line-height:0}
      .fx-stars svg{width:40px;height:40px;fill:#2a3550;transition:fill .18s,transform .18s}
      .fx-stars button.lit svg{fill:#ffd166;filter:drop-shadow(0 4px 10px rgba(255,209,102,.45))}
      .fx-stars button:hover svg{transform:scale(1.18) rotate(-6deg)}
      @media (prefers-reduced-motion: reduce){.fx-stars svg{transition:none}}`}</style>
    <div style={{textAlign:'center'}}>
      <div className="fx-stars" role="radiogroup" aria-label="评分"
        onMouseLeave={()=>setHover(0)}
        onKeyDown={e=>{ if(e.key==='ArrowRight')setLocked(Math.min(5,locked+1));
          if(e.key==='ArrowLeft')setLocked(Math.max(0,locked-1)); }}>
        {[1,2,3,4,5].map(n=><button key={n} role="radio" aria-checked={locked===n}
          aria-label={`${n} 星`} className={n<=shown?'lit':''}
          onMouseEnter={()=>setHover(n)} onClick={()=>setLocked(n)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/>
          </svg></button>)}
      </div>
      <div style={{color:'#aeb9cc',marginTop:14,minHeight:22}}>
        {shown?`${shown} 星 · ${LABELS[shown]}`:'点星星打个分'}</div>
    </div></>);
}
