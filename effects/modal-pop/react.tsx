'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
export default function ModalPop({ title, children, trigger = '打开弹窗' }:
  { title: string; children: ReactNode; trigger?: string }) {
  const [open, setOpen] = useState(false);
  const openRef = useRef<HTMLButtonElement>(null);
  const okRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    okRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    addEventListener('keydown', onKey);
    return () => { removeEventListener('keydown', onKey);
      document.body.style.overflow = ''; openRef.current?.focus(); };
  }, [open ]);
  return (<>
    <style>{`.fx-overlay{position:fixed;inset:0;z-index:90;display:grid;place-items:center;padding:20px;
        background:rgba(5,8,14,.62);backdrop-filter:blur(6px);
        opacity:0;pointer-events:none;transition:opacity .3s}
      .fx-overlay.open{opacity:1;pointer-events:auto}
      .fx-modal{width:min(420px,100%);background:#141b2c;border:1px solid #33415f;border-radius:22px;
        padding:30px;box-shadow:0 30px 80px rgba(0,0,0,.6);
        transform:scale(.88) translateY(16px);opacity:0;
        transition:transform .45s cubic-bezier(.2,1.25,.35,1),opacity .3s}
      .fx-overlay.open .fx-modal{transform:none;opacity:1}
      @media (prefers-reduced-motion: reduce){.fx-overlay,.fx-modal{transition:none}}`}</style>
    <button ref={openRef} onClick={() => setOpen(true)} style={{ border:0, cursor:'pointer',
      padding:'15px 36px', borderRadius:999, fontSize:16, fontWeight:700, color:'#fff',
      background:'linear-gradient(100deg,#4f7cff,#7a4fff)' }}>{trigger}</button>
    <div className={'fx-overlay' + (open ? ' open' : '')}
      onClick={e => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div className="fx-modal" role="dialog" aria-modal="true" aria-label={title}>
        <h2 style={{ margin:'0 0 10px', fontSize:22 }}>{title}</h2>
        <div style={{ color:'#9aa4b5', lineHeight:1.7, marginBottom:24 }}>{children}</div>
        <div style={{ display:'flex', gap:12, justifyContent:'flex-end' }}>
          <button onClick={() => setOpen(false)} style={{ border:0, cursor:'pointer',
            padding:'12px 26px', borderRadius:12, fontSize:15, fontWeight:700,
            background:'#1c2539', color:'#c6cede' }}>取消</button>
          <button ref={okRef} onClick={() => setOpen(false)} style={{ border:0, cursor:'pointer',
            padding:'12px 26px', borderRadius:12, fontSize:15, fontWeight:700, color:'#fff',
            background:'linear-gradient(100deg,#4f7cff,#7a4fff)' }}>知道了</button>
        </div>
      </div>
    </div></>);
}
