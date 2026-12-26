'use client';
import { useEffect, useState, type ReactNode } from 'react';
export default function GlassNav({ logo = 'fxbits', children }:
  { logo?: string; children?: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let ticking = false;
    const update = () => { setScrolled(scrollY > 24); ticking = false; };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    addEventListener('scroll', onScroll, { passive: true }); update();
    return () => removeEventListener('scroll', onScroll);
  }, []);
  return (<>
    <style>{`.fx-nav{position:fixed;top:0;left:0;right:0;z-index:50;display:flex;align-items:center;
        justify-content:space-between;padding:16px clamp(18px,5vw,44px);
        background:rgba(11,14,20,.45);backdrop-filter:blur(14px) saturate(1.5);
        -webkit-backdrop-filter:blur(14px) saturate(1.5);
        border-bottom:1px solid rgba(150,175,235,.12);
        transition:background .35s,box-shadow .35s,padding .35s}
      .fx-nav.scrolled{background:rgba(11,14,20,.82);padding-top:11px;padding-bottom:11px;
        box-shadow:0 10px 34px rgba(0,0,0,.45)}
      @media (max-width:640px){.fx-nav{backdrop-filter:blur(9px);-webkit-backdrop-filter:blur(9px)}}
      @media (prefers-reduced-motion: reduce){.fx-nav{transition:none}}`}</style>
    <header className={'fx-nav' + (scrolled ? ' scrolled' : '')}>
      <span style={{ fontWeight:800, fontSize:19 }}>{logo}</span>
      <nav style={{ display:'flex', gap:26 }}>{children}</nav>
    </header></>);
}
