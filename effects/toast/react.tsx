'use client';
import { useCallback, useRef, useState } from 'react';
type ToastItem = { id: number; title: string; msg: string; out?: boolean };
export default function Toasts({ duration = 3400, children }:
  { duration?: number; children: (fire: (t: string, m: string) => void) => React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const idRef = useRef(0);
  const fire = useCallback((title: string, msg: string) => {
    const id = ++idRef.current;
    setItems(prev => [...prev, { id, title, msg }]);
    setTimeout(() => setItems(prev => prev.map(t => t.id === id ? { ...t, out: true } : t)), duration);
    setTimeout(() => setItems(prev => prev.filter(t => t.id !== id)), duration + 520);
  }, [duration]);
  return (<>
    <style>{`.fx-toasts{position:fixed;right:20px;bottom:20px;z-index:80;display:flex;flex-direction:column;
        gap:12px;width:min(340px,calc(100vw - 40px))}
      .fx-toast{position:relative;overflow:hidden;background:rgba(20,27,44,.92);border:1px solid #33415f;
        border-radius:16px;padding:16px 18px 19px;box-shadow:0 18px 44px rgba(0,0,0,.5);
        animation:fx-toast-in .5s cubic-bezier(.2,.9,.25,1.15) both;
        transition:transform .5s ease,opacity .35s}
      .fx-toast.out{transform:translateX(120%);opacity:0}
      .fx-toast b{display:block;margin-bottom:3px;font-size:15px}
      .fx-toast span{color:#9aa4b5;font-size:14px;line-height:1.55}
      .fx-toast .bar{position:absolute;left:0;bottom:0;height:3px;width:100%;transform-origin:0 50%;
        background:linear-gradient(90deg,#4f7cff,#2fd4c4);animation:fx-count linear forwards}
      @keyframes fx-toast-in{from{transform:translateX(120%);opacity:0}}
      @keyframes fx-count{from{transform:scaleX(1)}to{transform:scaleX(0)}}
      @media (prefers-reduced-motion: reduce){.fx-toast{animation:none;transition:none}
        .fx-toast .bar{animation:none;transform:scaleX(0)}}`}</style>
    {children(fire)}
    <div className="fx-toasts" aria-live="polite">
      {items.map(t => (
        <div key={t.id} className={'fx-toast' + (t.out ? ' out' : '')}>
          <b>{t.title}</b><span>{t.msg}</span>
          <i className="bar" style={{ animationDuration: duration + 'ms' }} />
        </div>))}
    </div></>);
}
