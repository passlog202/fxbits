'use client';
import { useRef, type MouseEvent, type ReactNode } from 'react';
export default function RippleButton({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLButtonElement>(null);
  const click = (e: MouseEvent) => { const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.2;
    const i = document.createElement('i');
    i.style.cssText = `position:absolute;border-radius:50%;background:rgba(255,255,255,.5);pointer-events:none;width:${d}px;height:${d}px;left:${e.clientX-r.left}px;top:${e.clientY-r.top}px;transform:translate(-50%,-50%) scale(0);animation:fx-rip .6s ease-out forwards`;
    el.appendChild(i); setTimeout(() => i.remove(), 650); };
  return (<>
    <style>{`@keyframes fx-rip{to{transform:translate(-50%,-50%) scale(1);opacity:0}}
      @media (prefers-reduced-motion: reduce){.fx-ripple i{animation:none;opacity:0}}`}</style>
    <button ref={ref} className="fx-ripple" onClick={click}
      style={{ position:'relative', overflow:'hidden', border:0, cursor:'pointer', padding:'16px 44px',
        borderRadius:14, fontSize:17, fontWeight:700, color:'#fff', background:'#4f7cff' }}>{children}</button></>);
}
