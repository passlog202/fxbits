'use client';
import { useEffect, useRef, useState } from 'react';
const STEPS = ['账号','资料','偏好','完成'];
export default function ProgressStepsMicro() {
  const [step, setStep] = useState(0);
  const [shown, setShown] = useState(0);
  const raf = useRef(0);
  const target = Math.round(step / (STEPS.length - 1) * 100);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setShown(target); return; }
    const from = shown, t0 = performance.now();
    const frame = (t: number) => { const p = Math.min(1, (t - t0) / 700);
      setShown(Math.round(from + (target - from) * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf.current = requestAnimationFrame(frame); };
    raf.current = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);
  return (<div style={{ width:'min(560px,94vw)',color:'#e6e9f0' }}>
    <style>{`.fx-fill{transition:transform .7s cubic-bezier(.22,1.1,.36,1)}
      .fx-dot{transition:transform .45s cubic-bezier(.34,1.7,.64,1),background .3s,color .3s}
      @media (prefers-reduced-motion: reduce){.fx-fill,.fx-dot{transition:none}}`}</style>
    <div style={{ display:'flex',justifyContent:'space-between',alignItems:'baseline',marginBottom:22 }}>
      <h1 style={{ fontSize:20,margin:0 }}>完成你的资料</h1>
      <span style={{ fontSize:30,fontWeight:800,fontVariantNumeric:'tabular-nums',color:'#8fb0ff' }}>{shown}%</span>
    </div>
    <div role="progressbar" aria-label="完成进度" aria-valuemin={0} aria-valuemax={100} aria-valuenow={target}
      style={{ position:'relative',height:8,borderRadius:999,background:'#1c2538' }}>
      <div className="fx-fill" style={{ position:'absolute',inset:0,borderRadius:999,
        transformOrigin:'left center',transform:`scaleX(${step / (STEPS.length - 1)})`,
        background:'linear-gradient(90deg,#4f7cff,#7a4fff,#ff5f9e)' }} />
      <div aria-hidden style={{ position:'absolute',inset:0,display:'flex',justifyContent:'space-between',alignItems:'center' }}>
        {STEPS.map((s, i) => (
          <span key={s} className="fx-dot" style={{ width:30,height:30,borderRadius:'50%',
            display:'grid',placeItems:'center',fontSize:13,
            background:i<=step?'#4f7cff':'#141b2a',border:`2px solid ${i<=step?'#4f7cff':'#2b3854'}`,
            color:i<=step?'#fff':'#77839a',transform:i<=step?'scale(1.12)':'none' }}>
            {i < step ? '✓' : i + 1}
          </span>))}
      </div>
    </div>
    <div aria-hidden style={{ display:'flex',justifyContent:'space-between',marginTop:26,fontSize:13 }}>
      {STEPS.map((s, i) => <span key={s} style={{ width:30,textAlign:'center',whiteSpace:'nowrap',
        color:i<=step?'#e6e9f0':'#77839a' }}>{s}</span>)}
    </div>
    <div style={{ display:'flex',gap:12,justifyContent:'center',marginTop:34 }}>
      <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)}
        style={{ background:'#1b2334',color:'#dbe4f5',border:'1px solid #2b3854',borderRadius:10,padding:'10px 22px',cursor:'pointer' }}>上一步</button>
      <button type="button" disabled={step === STEPS.length - 1} onClick={() => setStep(step + 1)}
        style={{ background:'#4f7cff',color:'#fff',border:'1px solid #4f7cff',borderRadius:10,padding:'10px 22px',cursor:'pointer' }}>
        {step === STEPS.length - 1 ? '已完成' : '下一步'}</button>
    </div>
  </div>);
}
