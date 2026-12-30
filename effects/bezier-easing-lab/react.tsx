'use client';
import { useRef, useState } from 'react';
const S = 320;
export default function BezierEasingLab() {
  const [pts, setPts] = useState([{ x:.34, y:1.56 }, { x:.64, y:1 }]);
  const svgRef = useRef<SVGSVGElement>(null);
  const ballE = useRef<HTMLDivElement>(null);
  const ballL = useRef<HTMLDivElement>(null);
  const drag = (i: number) => (e: React.PointerEvent<SVGCircleElement>) => {
    const el = e.currentTarget, svg = svgRef.current;
    if (!svg) return;
    el.setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => { const r = svg.getBoundingClientRect();
      setPts(prev => prev.map((p, j) => j === i ? {
        x: Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)),
        y: Math.max(-.4, Math.min(1.8, 1 - (ev.clientY - r.top) / r.height)),
      } : p)); };
    const up = () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); };
    el.addEventListener('pointermove', move); el.addEventListener('pointerup', up);
  };
  const easeAt = (x: number) => { const [a, b] = pts; let lo = 0, hi = 1, t = x;
    const bx = (t: number) => 3*(1-t)**2*t*a.x + 3*(1-t)*t*t*b.x + t**3;
    const by = (t: number) => 3*(1-t)**2*t*a.y + 3*(1-t)*t*t*b.y + t**3;
    for (let i = 0; i < 24; i++) { t = (lo + hi) / 2; if (bx(t) < x) lo = t; else hi = t; }
    return by(t); };
  const play = () => {
    const e = ballE.current, l = ballL.current;
    if (!e || !l || !e.parentElement) return;
    const dist = e.parentElement.clientWidth - 22, D = 1100, t0 = performance.now();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      e.style.transform = l.style.transform = `translateX(${dist}px)`; return; }
    const frame = (t: number) => { const p = Math.min(1, (t - t0) / D);
      e.style.transform = `translateX(${easeAt(p) * dist}px)`;
      l.style.transform = `translateX(${p * dist}px)`;
      if (p < 1) requestAnimationFrame(frame); };
    requestAnimationFrame(frame);
  };
  const [a, b] = pts;
  return (<div style={{ display:'flex',gap:28,flexWrap:'wrap',justifyContent:'center',color:'#e6e9f0' }}>
    <div style={{ background:'#111827',border:'1px solid #26304a',borderRadius:20,padding:18 }}>
      <svg ref={svgRef} width={S} height={S} viewBox={`0 0 ${S} ${S}`} role="img"
        aria-label="贝塞尔曲线编辑器，拖动两个控制点调整缓动" style={{ display:'block',touchAction:'none' }}>
        <g stroke="#1e2a44"><path d="M0 80H320M0 160H320M0 240H320M80 0V320M160 0V320M240 0V320"/></g>
        <line x1="0" y1={S} x2={S} y2="0" stroke="#3a4a6e" strokeDasharray="5 6"/>
        <line x1="0" y1={S} x2={a.x*S} y2={S-a.y*S} stroke="#ff5f9e" strokeWidth="1.5"/>
        <line x1={S} y1="0" x2={b.x*S} y2={S-b.y*S} stroke="#ffb340" strokeWidth="1.5"/>
        <path d={`M0 ${S} C ${a.x*S} ${S-a.y*S}, ${b.x*S} ${S-b.y*S}, ${S} 0`}
          fill="none" stroke="#4f7cff" strokeWidth="3.5" strokeLinecap="round"/>
        <circle cx={a.x*S} cy={S-a.y*S} r="13" fill="#ff5f9e" stroke="#fff" strokeWidth="2.5"
          style={{ cursor:'grab' }} onPointerDown={drag(0)} />
        <circle cx={b.x*S} cy={S-b.y*S} r="13" fill="#ffb340" stroke="#fff" strokeWidth="2.5"
          style={{ cursor:'grab' }} onPointerDown={drag(1)} />
      </svg>
    </div>
    <div style={{ width:'min(340px,92vw)' }}>
      <h1 style={{ fontSize:20,margin:'0 0 8px' }}>贝塞尔缓动实验室</h1>
      <div style={{ background:'#0d1320',border:'1px solid #26304a',borderRadius:12,padding:'14px 16px',
        fontFamily:'ui-monospace,Menlo,monospace',fontSize:14,color:'#8fb0ff' }}>
        {`cubic-bezier(${a.x.toFixed(2)}, ${a.y.toFixed(2)}, ${b.x.toFixed(2)}, ${b.y.toFixed(2)})`}
      </div>
      {[['你的曲线', ballE, 'radial-gradient(circle at 35% 30%,#bcd2ff,#4f7cff)'],
        ['匀速 linear', ballL, 'radial-gradient(circle at 35% 30%,#ffd9a8,#ff9f43)']].map(([name, ref, bg]) => (
        <div key={name as string} style={{ position:'relative',height:34,borderBottom:'1px dashed #2b3854',marginTop:18 }}>
          <span style={{ position:'absolute',left:0,top:-4,fontSize:12,color:'#77839a' }}>{name as string}</span>
          <div ref={ref as React.RefObject<HTMLDivElement>} style={{ position:'absolute',bottom:4,left:0,
            width:22,height:22,borderRadius:'50%',background:bg as string }} />
        </div>))}
      <button type="button" onClick={play}
        style={{ background:'#4f7cff',color:'#fff',border:0,borderRadius:10,padding:'11px 24px',cursor:'pointer',marginTop:22 }}>
        ▶ 播放对比</button>
      <p style={{ color:'#77839a',fontSize:13,lineHeight:1.6 }}>
        拖粉/橙两个控制点改曲线。曲线越靠左上起步越快，越靠右下收尾越拖。调好把数值抄进 transition。</p>
    </div>
  </div>);
}
