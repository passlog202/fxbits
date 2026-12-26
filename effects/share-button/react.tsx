'use client';
import { useState } from 'react';
export default function ShareButton({ channels = ['微信','微博','X','链接'] }: { channels?: string[] }) {
  const [open, setOpen] = useState(false);
  return (<>
    <style>{`.fx-share{display:flex;align-items:center;gap:10px}
      .fx-share .main-btn{cursor:pointer;padding:14px 26px;border-radius:999px;border:0;background:linear-gradient(100deg,#4f7cff,#7a4fff);color:#fff;font-size:16px;font-weight:700}
      .fx-share .item{width:46px;height:46px;border-radius:50%;border:1px solid #2a3550;background:#161d2e;color:#dbe4f5;font-size:13px;font-weight:700;cursor:pointer;opacity:0;transform:translateX(-14px) scale(.6);pointer-events:none;transition:opacity .3s,transform .38s cubic-bezier(.2,1.5,.4,1)}
      .fx-share.open .item{opacity:1;transform:none;pointer-events:auto}
      @media (prefers-reduced-motion: reduce){.fx-share .item{transition:none}}`}</style>
    <div className={'fx-share'+(open?' open':'')}>
      <button className="main-btn" aria-expanded={open} onClick={()=>setOpen(!open)}>分享</button>
      {channels.map((c,i)=><button key={c} className="item" style={{transitionDelay:`${i*50}ms`}}>{c}</button>)}
    </div></>);
}
