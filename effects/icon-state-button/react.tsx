'use client';
import { useEffect, useRef, useState } from 'react';
type Phase = 'idle' | 'loading' | 'done';
export default function IconStateButton({ label = '保存到云端' }: { label?: string }) {
  const [phase, setPhase] = useState<Phase>('idle');
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const click = () => {
    if (phase !== 'idle') return;
    setPhase('loading');
    const wait = matchMedia('(prefers-reduced-motion: reduce)').matches ? 300 : 1400;
    timers.current.push(window.setTimeout(() => {
      setPhase('done');
      timers.current.push(window.setTimeout(() => setPhase('idle'), 1600));
    }, wait));
  };
  const layer = (on: boolean): React.CSSProperties => ({
    position:'absolute',inset:0,display:'grid',placeItems:'center',
    transition:'opacity .25s,transform .35s cubic-bezier(.34,1.56,.64,1)',
    opacity:on?1:0,transform:on?'none':'scale(.4)' });
  return (<>
    <style>{`@keyframes fx-spin{to{transform:rotate(360deg)}}
      .fx-check path{stroke-dasharray:24;stroke-dashoffset:24;transition:stroke-dashoffset .4s ease .05s}
      .fx-check.on path{stroke-dashoffset:0}
      @media (prefers-reduced-motion: reduce){.fx-spin-el{animation:none!important}}`}</style>
    <button type="button" onClick={click} disabled={phase !== 'idle'} aria-live="polite"
      style={{ display:'inline-flex',alignItems:'center',gap:10,minWidth:168,justifyContent:'center',
        background:'linear-gradient(100deg,#4f7cff,#7a4fff)',color:'#fff',border:0,borderRadius:14,
        padding:'15px 26px',fontSize:16,cursor:phase==='idle'?'pointer':'default',
        boxShadow:'0 8px 26px rgba(90,110,255,.4)' }}>
      <span aria-hidden style={{ position:'relative',width:20,height:20,flex:'none',display:'grid',placeItems:'center' }}>
        <span style={layer(phase === 'idle')}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m0 0 4.5-4.5M12 15 7.5 10.5"/><path d="M4 19h16"/></svg>
        </span>
        <span style={layer(phase === 'loading')}>
          <span className="fx-spin-el" style={{ width:18,height:18,borderRadius:'50%',
            border:'2.5px solid rgba(255,255,255,.35)',borderTopColor:'#fff',
            animation:'fx-spin .7s linear infinite' }} />
        </span>
        <span className={'fx-check' + (phase === 'done' ? ' on' : '')} style={layer(phase === 'done')}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 12.5 10 18 19.5 6.5"/></svg>
        </span>
      </span>
      {phase === 'idle' ? label : phase === 'loading' ? '保存中…' : '已保存'}
    </button></>);
}
