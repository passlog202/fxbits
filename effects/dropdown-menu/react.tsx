'use client';
import { useEffect, useRef, useState } from 'react';
export default function DropdownMenu({ label = '文件',
  items = [['新建项目','Ctrl N'],['打开…','Ctrl O'],['导出为图片','Ctrl E'],['分享链接','']] }:
  { label?: string; items?: [string, string][] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('click', close); document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('click', close); document.removeEventListener('keydown', esc); }; }, []);
  return (<>
    <style>{`.fx-dd{position:relative;display:inline-block}
      .fx-dd>button{display:flex;gap:10px;align-items:center;padding:13px 22px;border-radius:14px;cursor:pointer;
        border:1px solid #33415f;background:linear-gradient(160deg,#1a2236,#121826);color:#e6e9f0;font-size:16px;font-weight:700}
      .fx-dd .chev{transition:transform .3s}.fx-dd.open .chev{transform:rotate(180deg)}
      .fx-dd ul{position:absolute;top:calc(100% + 10px);left:0;min-width:230px;margin:0;padding:8px;list-style:none;z-index:30;
        border-radius:16px;background:rgba(20,26,40,.92);border:1px solid #2c3a58;backdrop-filter:blur(14px);
        box-shadow:0 24px 50px rgba(0,0,0,.5);opacity:0;transform:translateY(-8px) scale(.98);transform-origin:20% 0;
        pointer-events:none;transition:opacity .22s,transform .22s cubic-bezier(.2,.9,.3,1.2)}
      .fx-dd.open ul{opacity:1;transform:none;pointer-events:auto}
      .fx-dd li button{display:flex;justify-content:space-between;width:100%;padding:11px 14px;border:0;border-radius:10px;
        background:none;color:#c9d3e6;font-size:15px;cursor:pointer;text-align:left}
      .fx-dd li button:hover{background:rgba(79,124,255,.16);color:#fff}
      .fx-dd kbd{color:#7d8aa5;font-size:12px}
      @media (prefers-reduced-motion: reduce){.fx-dd ul,.fx-dd .chev{transition:none}}`}</style>
    <div ref={ref} className={`fx-dd${open ? ' open' : ''}`}>
      <button aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        {label} <span className="chev">▾</span></button>
      <ul role="menu">{items.map(([t, k]) => <li key={t}>
        <button role="menuitem" onClick={() => setOpen(false)}>{t}{k && <kbd>{k}</kbd>}</button></li>)}</ul>
    </div></>);
}
