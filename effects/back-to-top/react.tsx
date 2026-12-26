'use client';
import { useEffect, useRef, useState } from 'react';
export default function BackToTop() {
  const [show, setShow] = useState(false); const barRef = useRef<SVGCircleElement>(null);
  const C = 2 * Math.PI * 24;
  useEffect(() => { let ticking = false;
    const update = () => { const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? scrollY / max : 0;
      if (barRef.current) barRef.current.style.strokeDashoffset = String(C * (1 - p));
      setShow(scrollY > innerHeight * .8); ticking = false; };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    addEventListener('scroll', onScroll, { passive: true }); update();
    return () => removeEventListener('scroll', onScroll); }, [C]);
  const go = () => scrollTo({ top: 0,
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  return (<>
    <style>{`.fx-top{position:fixed;right:22px;bottom:22px;width:54px;height:54px;border-radius:50%;border:1px solid #2a3550;background:rgba(18,23,34,.9);color:#dbe4f5;font-size:19px;cursor:pointer;opacity:0;transform:translateY(16px);pointer-events:none;transition:opacity .3s,transform .35s cubic-bezier(.2,1.2,.4,1)}
      .fx-top.show{opacity:1;transform:none;pointer-events:auto}
      .fx-top svg{position:absolute;inset:-1px;transform:rotate(-90deg)}
      .fx-top circle{fill:none;stroke-width:3}
      @media (prefers-reduced-motion: reduce){.fx-top{transition:none}}`}</style>
    <button className={'fx-top'+(show?' show':'')} aria-label="回到顶部" onClick={go}>
      <svg viewBox="0 0 54 54" aria-hidden="true">
        <circle cx="27" cy="27" r="24" stroke="#26304a"/>
        <circle ref={barRef} cx="27" cy="27" r="24" stroke="#4f7cff" strokeLinecap="round"
          strokeDasharray={C} strokeDashoffset={C}/>
      </svg>↑</button></>);
}
