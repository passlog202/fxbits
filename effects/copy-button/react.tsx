'use client';
import { useRef, useState } from 'react';
export default function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const copy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
      else { const ta = document.createElement('textarea'); ta.value = text;
        ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
    } catch { return; }
    setDone(true); clearTimeout(timer.current);
    timer.current = setTimeout(() => setDone(false), 1600);
  };
  return (<>
    <style>{`.fx-copy{border:0;cursor:pointer;min-width:104px;padding:10px 16px;border-radius:10px;
        font-size:14px;font-weight:700;color:#fff;background:linear-gradient(100deg,#4f7cff,#7a4fff);
        transition:background .3s,transform .15s}
      .fx-copy:active{transform:scale(.96)}
      .fx-copy.done{background:linear-gradient(100deg,#12b981,#0ea5a4)}
      .fx-copy .fx-check{display:inline-block;opacity:0;transform:scale(.4) rotate(-30deg);
        transition:opacity .25s,transform .35s cubic-bezier(.34,1.8,.64,1)}
      .fx-copy.done .fx-check{opacity:1;transform:none}
      @media (prefers-reduced-motion: reduce){.fx-copy,.fx-copy .fx-check{transition:none}}`}</style>
    <button className={'fx-copy' + (done ? ' done' : '')} onClick={copy}>
      <span className="fx-check">✓</span> {done ? '已复制' : '复制'}
    </button></>);
}
