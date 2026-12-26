'use client';
import { useRef, type PointerEvent } from 'react';
const APPS=[['⌂','#4f7cff,#7a4fff','主页'],['✉','#2fd4c4,#1d8fbf','消息'],['▦','#ff8a5c,#f0447c','照片'],
 ['♪','#ffd166,#f08c2e','音乐'],['</>','#9b5cff,#4f7cff','代码'],['▤','#3ddc84,#159a7c','日历'],['⚙','#5c6b8a,#2c3550','设置']];
export default function Dock({ max = 1.6, range = 110 }: { max?: number; range?: number }) {
  const ref = useRef<HTMLElement>(null);
  const move = (e: PointerEvent) => { const nav = ref.current; if (!nav) return;
    if (!matchMedia('(pointer:fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (const el of [...nav.children] as HTMLElement[]) { const r = el.getBoundingClientRect();
      const d = Math.abs(e.clientX - (r.left + r.width / 2));
      const s = 1 + (max - 1) * Math.max(0, 1 - d / range);
      el.style.transform = `scale(${s}) translateY(${-(s - 1) * 10}px)`; } };
  const leave = () => { const nav = ref.current; if (!nav) return;
    for (const el of [...nav.children] as HTMLElement[]) {
      el.style.transition = 'transform .3s cubic-bezier(.2,.9,.3,1.3)'; el.style.transform = '';
      setTimeout(() => { el.style.transition = ''; }, 320); } };
  return (<>
    <style>{`.fx-dock{display:flex;gap:10px;align-items:flex-end;padding:12px 14px;border-radius:26px;
      background:rgba(24,30,46,.55);border:1px solid rgba(150,175,255,.22);backdrop-filter:blur(16px) saturate(1.4)}
      .fx-dock button{width:54px;height:54px;border:0;border-radius:16px;cursor:pointer;color:#fff;font-size:21px;
      font-weight:800;transform-origin:50% 100%;will-change:transform}
      @media (max-width:560px){.fx-dock button{width:42px;height:42px;font-size:17px}}`}</style>
    <nav ref={ref} className="fx-dock" aria-label="程序坞" onPointerMove={move} onPointerLeave={leave}>
      {APPS.map(([icon, grad, label]) => <button key={label} aria-label={label}
        style={{ background: `linear-gradient(145deg,${grad})` }}>{icon}</button>)}
    </nav></>);
}
