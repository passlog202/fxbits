'use client';
import { useEffect, useRef, useState } from 'react';
export default function TabsUnderline({ tabs, panels }: { tabs: string[]; panels: string[] }) {
  const [active, setActive] = useState(0);
  const barRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const move = () => { const bar = barRef.current, line = lineRef.current; if (!bar || !line) return;
      const tab = bar.querySelectorAll('button')[active] as HTMLButtonElement;
      line.style.width = tab.offsetWidth + 'px';
      line.style.transform = `translateX(${tab.offsetLeft}px)`; };
    move(); addEventListener('resize', move);
    return () => removeEventListener('resize', move);
  }, [active]);
  return (<>
    <style>{`.fx-tabbar{position:relative;display:flex;gap:6px;border-bottom:1px solid #26304a}
      .fx-tab{border:0;background:none;cursor:pointer;padding:13px 18px;font-size:16px;
        color:#9aa4b5;font-weight:600;transition:color .25s}
      .fx-tab.active{color:#fff}
      .fx-underline{position:absolute;bottom:-1px;left:0;height:3px;border-radius:3px;
        background:linear-gradient(90deg,#4f7cff,#b45cff);
        transition:transform .42s cubic-bezier(.65,0,.25,1),width .42s cubic-bezier(.65,0,.25,1)}
      .fx-panel{padding:26px 6px;color:#b9c2d6;line-height:1.75;animation:fx-fadeup .4s ease both}
      @keyframes fx-fadeup{from{opacity:0;transform:translateY(10px)}}
      @media (prefers-reduced-motion: reduce){.fx-underline{transition:none}.fx-panel{animation:none}}`}</style>
    <div>
      <div className="fx-tabbar" ref={barRef} role="tablist">
        {tabs.map((t, i) => <button key={t} role="tab" aria-selected={i === active}
          className={'fx-tab' + (i === active ? ' active' : '')}
          onClick={() => setActive(i)}>{t}</button>)}
        <span className="fx-underline" ref={lineRef} />
      </div>
      <div className="fx-panel" key={active}>{panels[active]}</div>
    </div></>);
}
