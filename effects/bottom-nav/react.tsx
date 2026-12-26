'use client';
import { useEffect, useRef, useState } from 'react';
const TABS=[['⌂','首页'],['◎','发现'],['✉','消息'],['◉','我的']];
export default function BottomNav({ onChange }: { onChange?: (i: number) => void }) {
  const [active, setActive] = useState(0);
  const navRef = useRef<HTMLElement>(null), pillRef = useRef<HTMLSpanElement>(null);
  const move = (i: number) => { const nav = navRef.current, pill = pillRef.current; if (!nav || !pill) return;
    const btn = nav.querySelectorAll('button')[i] as HTMLElement;
    pill.style.width = btn.offsetWidth + 'px';
    pill.style.transform = `translateX(${btn.offsetLeft - 8}px)`; };
  useEffect(() => { move(active);
    const onResize = () => move(active);
    addEventListener('resize', onResize);
    return () => removeEventListener('resize', onResize); }, [active]);
  return (<>
    <style>{`.fx-bnav{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);display:flex;gap:4px;
      padding:8px;border-radius:24px;background:rgba(20,26,40,.78);border:1px solid #2c3a58;z-index:40;
      backdrop-filter:blur(16px) saturate(1.4);box-shadow:0 20px 44px rgba(0,0,0,.5)}
      .fx-bnav .pill{position:absolute;top:8px;left:8px;height:calc(100% - 16px);border-radius:17px;
        background:linear-gradient(120deg,#4f7cff,#7a4fff);transition:transform .38s cubic-bezier(.3,.9,.3,1.15),width .38s}
      .fx-bnav button{position:relative;z-index:1;border:0;background:none;cursor:pointer;color:#93a2bd;
        padding:9px 20px;border-radius:17px;font-size:13px;font-weight:700;display:grid;gap:2px;justify-items:center;transition:color .25s}
      .fx-bnav button b{font-size:19px;line-height:1;transition:transform .3s cubic-bezier(.2,.9,.3,1.6)}
      .fx-bnav button.on{color:#fff}.fx-bnav button.on b{transform:translateY(-2px) scale(1.12)}
      @media (prefers-reduced-motion: reduce){.fx-bnav .pill,.fx-bnav button b{transition:none}}`}</style>
    <nav ref={navRef} className="fx-bnav" aria-label="底部导航">
      <span ref={pillRef} className="pill" aria-hidden="true" />
      {TABS.map(([icon, label], i) => <button key={label} className={i === active ? 'on' : ''}
        aria-current={i === active} onClick={() => { setActive(i); onChange?.(i); }}>
        <b>{icon}</b>{label}</button>)}
    </nav></>);
}
