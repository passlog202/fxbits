'use client';
import { useState } from 'react';
export default function SpringSwitch({ label = '浅色模式', defaultOn = false }:
  { label?: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (<>
    <style>{`.fx-sw{display:inline-flex;align-items:center;gap:16px;cursor:pointer;user-select:none;color:#e6e9f0}
      .fx-sw-track{position:relative;width:76px;height:42px;border-radius:999px;flex:none;
        background:linear-gradient(120deg,#1c2a4a,#141b2a);border:1px solid #33415f;transition:background .4s,box-shadow .4s}
      .fx-sw-track.on{background:linear-gradient(100deg,#ffb340,#ff7a59);border-color:transparent;
        box-shadow:0 6px 22px rgba(255,150,80,.45)}
      .fx-sw-thumb{position:absolute;top:4px;left:4px;width:32px;height:32px;border-radius:50%;
        background:linear-gradient(145deg,#f4f6fb,#c3cbdd);display:grid;place-items:center;
        box-shadow:0 3px 10px rgba(0,0,0,.45);transition:transform .55s cubic-bezier(.34,1.8,.64,1)}
      .fx-sw-track.on .fx-sw-thumb{transform:translateX(34px)}
      .fx-sw:active .fx-sw-thumb{transform:scaleX(1.18)}
      .fx-sw-track.on:active .fx-sw-thumb{transform:translateX(34px) scaleX(1.18)}
      .fx-sw-thumb svg{width:18px;height:18px;grid-area:1/1;transition:opacity .3s,transform .45s cubic-bezier(.34,1.56,.64,1)}
      .fx-sw input:focus-visible + .fx-sw-track{outline:2px solid #8fb0ff;outline-offset:3px}
      @media (prefers-reduced-motion: reduce){.fx-sw-thumb,.fx-sw-thumb svg{transition:none}}`}</style>
    <label className="fx-sw">
      <input type="checkbox" checked={on} onChange={e => setOn(e.target.checked)}
        style={{ position:'absolute',opacity:0,width:0,height:0 }} />
      <span className={'fx-sw-track' + (on ? ' on' : '')}><span className="fx-sw-thumb">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden
          style={{ color:'#43527a',opacity:on?0:1,transform:on?'rotate(90deg) scale(.4)':'none' }}>
          <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 1 0 10.5 10.5z"/></svg>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden
          style={{ color:'#e8930c',opacity:on?1:0,transform:on?'none':'rotate(-90deg) scale(.4)' }}>
          <circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/>
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.5 4.5l2 2M17.5 17.5l2 2M19.5 4.5l-2 2M6.5 17.5l-2 2"/></svg>
      </span></span>{label}
    </label></>);
}
