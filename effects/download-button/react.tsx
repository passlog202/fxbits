'use client';
import { useRef, useState } from 'react';
export default function DownloadButton({ duration = 2200 }: { duration?: number }) {
  const [pct, setPct] = useState(0); const [state, setState] = useState<'idle'|'busy'|'done'>('idle');
  const raf = useRef(0);
  const start = () => { if (state !== 'idle') return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setPct(100); setState('done'); return; }
    setState('busy'); const t0 = performance.now();
    const frame = (t: number) => { const p = Math.min(1, (t - t0) / duration);
      const e = p < .8 ? p * 1.05 : .84 + (p - .8) * .8;
      setPct(Math.round(Math.min(1, e) * 100));
      if (p < 1) raf.current = requestAnimationFrame(frame); else setState('done'); };
    raf.current = requestAnimationFrame(frame); };
  return (<>
    <style>{`.fx-dl{position:relative;overflow:hidden;cursor:pointer;min-width:220px;padding:16px 34px;border-radius:14px;border:1px solid #2c4a8a;background:#14213d;color:#dbe7ff;font-size:16px;font-weight:700}
      .fx-dl .fill{position:absolute;inset:0;transform-origin:0 50%;background:linear-gradient(90deg,#2f6bff,#7a4fff)}
      .fx-dl .label{position:relative}
      .fx-dl.done{border-color:#1f6b4a;background:#0f2a1e;color:#a7f3c9}
      .fx-dl.done .fill{background:linear-gradient(90deg,#14532d,#1f7a4d)}`}</style>
    <button className={'fx-dl'+(state==='done'?' done':'')} onClick={start} disabled={state!=='idle'}>
      <span className="fill" style={{ transform: `scaleX(${pct/100})` }}/>
      <span className="label">{state==='idle'?'↓ 下载安装包':state==='busy'?`下载中 ${pct}%`:'✓ 下载完成'}</span>
    </button></>);
}
