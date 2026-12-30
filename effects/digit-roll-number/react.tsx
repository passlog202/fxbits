'use client';
import { useState } from 'react';
function Digit({ d }: { d: number }) {
  return (
    <span style={{ height:'1em',overflow:'hidden',display:'inline-block' }} aria-hidden>
      <span style={{ display:'flex',flexDirection:'column',
        transition:'transform .8s cubic-bezier(.22,1.2,.36,1)',
        transform:`translateY(${-d}em)` }}>
        {[0,1,2,3,4,5,6,7,8,9].map(n => <span key={n} style={{ height:'1em',lineHeight:1 }}>{n}</span>)}
      </span>
    </span>);
}
export default function DigitRollNumber({ initial = 73 }: { initial?: number }) {
  const [v, setV] = useState(initial);
  const digits = String(v).split('').map(Number);
  return (<div style={{ textAlign:'center',color:'#e6e9f0' }}>
    <style>{`@media (prefers-reduced-motion: reduce){.fx-digit-strip{transition:none!important}}`}</style>
    <div role="img" aria-label={`当前数值 ${v}%`}
      style={{ display:'inline-flex',alignItems:'baseline',fontSize:'clamp(64px,14vw,110px)',
        fontWeight:800,fontVariantNumeric:'tabular-nums',lineHeight:1 }}>
      {digits.map((d, i) => <Digit key={digits.length - 1 - i} d={d} />)}
      <span aria-hidden style={{ fontSize:'.45em',color:'#8fb0ff',marginLeft:4 }}>%</span>
    </div>
    <div style={{ marginTop:28,display:'flex',gap:14,justifyContent:'center',alignItems:'center' }}>
      <input type="range" min={0} max={100} value={v} aria-label="调整数值"
        onChange={e => setV(+e.target.value)} style={{ accentColor:'#4f7cff',width:200 }} />
      <button type="button" onClick={() => setV(Math.floor(Math.random() * 101))}
        style={{ background:'#1b2334',color:'#dbe4f5',border:'1px solid #2b3854',
          borderRadius:10,padding:'9px 18px',cursor:'pointer' }}>随机一个</button>
    </div>
  </div>);
}
