'use client';
import { useRef, useState } from 'react';
const GAP = 10;
export default function DragSortList({ initial = ['写周报','健身 30 分钟','读完第三章','给妈妈打电话','整理桌面'] }:
  { initial?: string[] }) {
  const [items, setItems] = useState(initial);
  const [drag, setDrag] = useState<{ from:number; to:number; dy:number } | null>(null);
  const [live, setLive] = useState('');
  const listRef = useRef<HTMLUListElement>(null);
  const start = (e: React.PointerEvent<HTMLLIElement>, from: number) => {
    const li = e.currentTarget, h = li.offsetHeight + GAP, startY = e.clientY;
    li.setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => { const dy = ev.clientY - startY;
      const to = Math.max(0, Math.min(items.length - 1, from + Math.round(dy / h)));
      setDrag({ from, to, dy }); };
    const up = () => { li.removeEventListener('pointermove', move); li.removeEventListener('pointerup', up);
      setDrag(cur => { if (cur && cur.to !== cur.from) {
          setItems(prev => { const next = [...prev]; const [m] = next.splice(cur.from, 1);
            next.splice(cur.to, 0, m); return next; });
          setLive(`已移动到第 ${cur.to + 1} 位`); }
        return null; }); };
    li.addEventListener('pointermove', move); li.addEventListener('pointerup', up);
  };
  const keyMove = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    const j = i + (e.key === 'ArrowUp' ? -1 : 1);
    if (j < 0 || j >= items.length) return;
    e.preventDefault();
    setItems(prev => { const next = [...prev]; [next[i], next[j]] = [next[j], next[i]]; return next; });
    setLive(`已移动到第 ${j + 1} 位`);
    requestAnimationFrame(() => (listRef.current?.children[j] as HTMLElement)?.focus());
  };
  const shiftFor = (i: number) => {
    if (!drag || i === drag.from) return '';
    const h = 58 + GAP;
    if (drag.from < drag.to && i > drag.from && i <= drag.to) return `translateY(${-h}px)`;
    if (drag.from > drag.to && i < drag.from && i >= drag.to) return `translateY(${h}px)`;
    return '';
  };
  return (<div style={{ width:'min(420px,94vw)',color:'#e6e9f0' }}>
    <style>{`.fx-drag-li{transition:transform .28s cubic-bezier(.34,1.3,.64,1)}
      @media (prefers-reduced-motion: reduce){.fx-drag-li{transition:none}}`}</style>
    <h1 style={{ fontSize:20,margin:'0 0 6px' }}>本周优先级</h1>
    <p style={{ color:'#77839a',fontSize:13,margin:'0 0 16px' }}>拖动排序，或聚焦后用 ↑ ↓ 键移动</p>
    <ul ref={listRef} style={{ listStyle:'none',margin:0,padding:0,display:'flex',flexDirection:'column',gap:GAP }}>
      {items.map((t, i) => (
        <li key={t} tabIndex={0} className="fx-drag-li" aria-label={`${t}，按上下键移动`}
          onPointerDown={e => start(e, i)} onKeyDown={e => keyMove(e, i)}
          style={{ display:'flex',gap:12,alignItems:'center',background:'#141b2a',
            border:`1px solid ${drag?.from === i ? '#4f7cff' : '#26304a'}`,borderRadius:14,
            padding:'16px 18px',cursor:'grab',userSelect:'none',touchAction:'none',position:'relative',
            zIndex: drag?.from === i ? 2 : undefined,
            transform: drag?.from === i ? `translateY(${drag.dy}px) scale(1.02)` : shiftFor(i),
            transition: drag?.from === i ? 'none' : undefined }}>
          <span aria-hidden style={{ color:'#5b6a85' }}>⠿</span>{t}
        </li>))}
    </ul>
    <p aria-live="polite" style={{ position:'absolute',left:-9999 }}>{live}</p>
  </div>);
}
