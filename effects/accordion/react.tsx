'use client';
import { useState } from 'react';
export default function Accordion({ items, single = true }:
  { items: { q: string; a: string }[]; single?: boolean }) {
  const [open, setOpen] = useState<number[]>([0]);
  const toggle = (i: number) => setOpen(prev =>
    prev.includes(i) ? prev.filter(x => x !== i) : single ? [i] : [...prev, i]);
  return (<>
    <style>{`.fx-acc{display:grid;gap:12px}
      .fx-item{background:#121722;border:1px solid #26304a;border-radius:16px;overflow:hidden;transition:border-color .3s}
      .fx-item.open{border-color:#3a4f86}
      .fx-head{width:100%;display:flex;justify-content:space-between;align-items:center;gap:16px;border:0;
        background:none;cursor:pointer;padding:19px 22px;text-align:left;font-size:16px;font-weight:700;color:#e6e9f0}
      .fx-arrow{flex:none;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;
        background:#1c2539;color:#8fb0ff;font-size:13px;transition:transform .4s cubic-bezier(.65,0,.25,1)}
      .fx-item.open .fx-arrow{transform:rotate(180deg)}
      .fx-body{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s cubic-bezier(.65,0,.25,1)}
      .fx-item.open .fx-body{grid-template-rows:1fr}
      .fx-body>div{overflow:hidden}
      .fx-body p{margin:0;padding:0 22px 20px;color:#9aa4b5;line-height:1.75}
      @media (prefers-reduced-motion: reduce){.fx-body,.fx-arrow{transition:none}}`}</style>
    <div className="fx-acc">
      {items.map((it, i) => (
        <div key={i} className={'fx-item' + (open.includes(i) ? ' open' : '')}>
          <button className="fx-head" aria-expanded={open.includes(i)} onClick={() => toggle(i)}>
            {it.q}<span className="fx-arrow">▾</span></button>
          <div className="fx-body"><div><p>{it.a}</p></div></div>
        </div>))}
    </div></>);
}
