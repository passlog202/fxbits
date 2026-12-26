'use client';
import { useState } from 'react';
export default function ToggleSwitch({ label = '接收通知', defaultOn = true }:
  { label?: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (<>
    <style>{`.fx-toggle{display:inline-flex;align-items:center;gap:14px;cursor:pointer;user-select:none}
      .fx-track{position:relative;width:64px;height:36px;border-radius:999px;flex:none;background:#232c42;
        border:1px solid #33415f;transition:background .35s,border-color .35s}
      .fx-thumb{position:absolute;top:3px;left:3px;width:28px;height:28px;border-radius:50%;
        background:linear-gradient(145deg,#f4f6fb,#c3cbdd);box-shadow:0 2px 8px rgba(0,0,0,.45);
        transition:transform .45s cubic-bezier(.34,1.56,.64,1)}
      .fx-track.on{background:linear-gradient(100deg,#4f7cff,#7a4fff);border-color:transparent;
        box-shadow:0 4px 18px rgba(90,110,255,.45)}
      .fx-track.on .fx-thumb{transform:translateX(28px)}
      .fx-toggle input:focus-visible + .fx-track{outline:2px solid #8fb0ff;outline-offset:3px}
      @media (prefers-reduced-motion: reduce){.fx-thumb,.fx-track{transition:none}}`}</style>
    <label className="fx-toggle">
      <input type="checkbox" checked={on} onChange={e => setOn(e.target.checked)}
        style={{ position:'absolute', opacity:0, width:0, height:0 }} />
      <span className={'fx-track' + (on ? ' on' : '')}><span className="fx-thumb" /></span>{label}
    </label></>);
}
