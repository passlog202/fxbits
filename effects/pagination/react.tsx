'use client';
import { useState } from 'react';
export default function Pagination({ total = 24, onChange }:
  { total?: number; onChange?: (p: number) => void }) {
  const [cur, setCur] = useState(1);
  const go = (p: number) => { const next = Math.min(total, Math.max(1, p)); setCur(next); onChange?.(next); };
  const set = new Set([1, 2, total - 1, total, cur - 1, cur, cur + 1]);
  const list = [...set].filter(p => p >= 1 && p <= total).sort((a, b) => a - b);
  const items: (number | '…')[] = []; let prev = 0;
  for (const p of list) { if (p - prev > 1) items.push('…'); items.push(p); prev = p; }
  return (<>
    <style>{`.fx-pager{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
      .fx-pager button{min-width:44px;height:44px;padding:0 14px;border-radius:13px;cursor:pointer;
        border:1px solid #2c3a58;background:#141b2c;color:#c9d3e6;font-size:15px;font-weight:700;
        transition:transform .18s,background .2s,color .2s}
      .fx-pager button:hover:not(:disabled){transform:translateY(-2px);background:#1c2740;color:#fff}
      .fx-pager button.on{background:linear-gradient(120deg,#4f7cff,#7a4fff);border-color:transparent;color:#fff;
        box-shadow:0 10px 24px rgba(79,124,255,.4)}
      .fx-pager button:disabled{opacity:.35;cursor:not-allowed}
      .fx-pager span{align-self:center;color:#5f6d88}
      @media (prefers-reduced-motion: reduce){.fx-pager button{transition:none}}`}</style>
    <nav className="fx-pager" aria-label="分页">
      <button disabled={cur === 1} aria-label="上一页" onClick={() => go(cur - 1)}>‹</button>
      {items.map((p, i) => p === '…' ? <span key={i}>…</span> :
        <button key={p} className={p === cur ? 'on' : ''} aria-current={p === cur ? 'page' : undefined}
          onClick={() => go(p)}>{p}</button>)}
      <button disabled={cur === total} aria-label="下一页" onClick={() => go(cur + 1)}>›</button>
    </nav></>);
}
