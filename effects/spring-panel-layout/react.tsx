'use client';
import { useRef, useState } from 'react';
const ITEMS = [
  { title: '概览', body: '点任意面板，它变宽、邻居弹簧让位。' },
  { title: '数据', body: 'FLIP 只动画 transform，不动画宽度。' },
  { title: '设置', body: '过冲曲线收尾轻轻回弹。' },
];
export default function SpringPanelLayout() {
  const [active, setActive] = useState(0);
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const pick = (i: number) => {
    if (i === active) return;
    const els = refs.current.filter(Boolean) as HTMLButtonElement[];
    const before = els.map(el => el.getBoundingClientRect());
    setActive(i);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    requestAnimationFrame(() => {
      els.forEach((el, j) => { const r = el.getBoundingClientRect();
        el.style.transition = 'none';
        el.style.transform = `translateX(${before[j].left - r.left}px) scaleX(${before[j].width / r.width})`; });
      requestAnimationFrame(() => els.forEach(el => { el.style.transition = ''; el.style.transform = ''; }));
    });
  };
  return (<>
    <style>{`.fx-row{display:flex;gap:14px;height:240px;width:min(760px,94vw)}
      .fx-panel{flex:1;border-radius:20px;padding:20px;cursor:pointer;border:1px solid #26304a;text-align:left;
        background:linear-gradient(160deg,#182238,#111827);transform-origin:left center;overflow:hidden;
        transition:transform .65s cubic-bezier(.34,1.4,.64,1);color:#e6e9f0;font:inherit}
      .fx-panel.wide{flex:2.4;background:linear-gradient(160deg,#24407c,#17264a);border-color:#3d5a9e}
      @media (prefers-reduced-motion: reduce){.fx-panel{transition:none}}`}</style>
    <div className="fx-row">
      {ITEMS.map((it, i) => (
        <button key={it.title} type="button" ref={el => { refs.current[i] = el; }}
          className={'fx-panel' + (i === active ? ' wide' : '')} onClick={() => pick(i)}>
          <h2 style={{ margin:'0 0 8px',fontSize:20 }}>{it.title}</h2>
          <p style={{ margin:0,color:'#aeb8ca',fontSize:14,lineHeight:1.6 }}>{it.body}</p>
        </button>))}
    </div></>);
}
