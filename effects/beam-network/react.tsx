'use client';
import { useEffect, useRef, useState } from 'react';

const LABELS: string[] = ['数据', '模型', '接口', '缓存', '队列', '存储', '监控', '网关'];
const CX = 460, CY = 270;

type NodePos = { label: string; x: number; y: number; d: string };

const NODES: NodePos[] = LABELS.map((label, i) => {
  const a = i / LABELS.length * Math.PI * 2 - Math.PI / 2;
  const x = CX + Math.cos(a) * 370, y = CY + Math.sin(a) * 205;
  const mx = (CX + x) / 2 - Math.sin(a) * 70, my = (CY + y) / 2 + Math.cos(a) * 70;
  return { label, x, y, d: `M${CX} ${CY} Q${mx} ${my} ${x} ${y}` };
});

export default function BeamNetwork({ period = 2600 }: { period?: number }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const [hot, setHot] = useState<number>(-1);
  useEffect(() => {
    const svg = svgRef.current; if (!svg) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0, visible = true;
    const lens: number[] = pathRefs.current.map((p) => p?.getTotalLength() ?? 0);
    const t0 = performance.now();
    const tick = (now: number): void => {
      const t = (now - t0) / period;
      dotRefs.current.forEach((c, i) => {
        const path = pathRefs.current[i]; if (!c || !path) return;
        const u = (t + i / NODES.length) % 1;
        const p = path.getPointAtLength(u * lens[i]);
        c.setAttribute('cx', String(p.x));
        c.setAttribute('cy', String(p.y));
        c.setAttribute('opacity', String(Math.sin(u * Math.PI)));
      });
      if (visible) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting; cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(tick);
    });
    io.observe(svg);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [period]);
  return (
    <svg ref={svgRef} viewBox="0 0 920 540" role="img"
      aria-label="中心枢纽连接八个节点的光束网络"
      style={{ width: '100%', height: 'auto', display: 'block' }}>
      <defs>
        <linearGradient id="fx-beam-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#38bdf8" />
          <stop offset="1" stopColor="#a78bfa" />
        </linearGradient>
        <radialGradient id="fx-beam-hub">
          <stop offset="0" stopColor="#38bdf8" stopOpacity=".55" />
          <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <style>{`.fx-flow{animation:fx-dash 1.1s linear infinite}
        @keyframes fx-dash{to{stroke-dashoffset:-18}}
        @media (prefers-reduced-motion: reduce){
          .fx-flow{animation:none}.fx-pulse{display:none}}`}</style>
      <circle cx={CX} cy={CY} r={150} fill="url(#fx-beam-hub)" />
      {NODES.map((n, i) => (
        <path key={'w' + i} d={n.d} fill="none"
          stroke="rgba(110,160,255,.18)" strokeWidth={1.4} />
      ))}
      {NODES.map((n, i) => (
        <path key={'f' + i} d={n.d} className="fx-flow" fill="none"
          ref={(el) => { pathRefs.current[i] = el; }}
          stroke="url(#fx-beam-g)" strokeLinecap="round"
          strokeDasharray="2 16" strokeWidth={hot === i ? 3.4 : 2}
          opacity={hot === i ? 1 : 0.85}
          style={{ animationDelay: `${i * 0.14}s` }} />
      ))}
      {NODES.map((n, i) => (
        <circle key={'p' + i} r={4} className="fx-pulse" fill="#bfe6ff"
          ref={(el) => { dotRefs.current[i] = el; }}
          style={{ filter: 'drop-shadow(0 0 6px #38bdf8)' }} />
      ))}
      {NODES.map((n, i) => (
        <g key={'n' + i} tabIndex={0} aria-label={n.label}
          style={{ cursor: 'pointer' }}
          onPointerEnter={() => setHot(i)} onPointerLeave={() => setHot(-1)}
          onFocus={() => setHot(i)} onBlur={() => setHot(-1)}>
          <circle cx={n.x} cy={n.y} r={34} fill="#121a2c"
            stroke={hot === i ? '#7dd3fc' : 'rgba(140,190,255,.55)'}
            strokeWidth={hot === i ? 2.4 : 1.4} />
          <text x={n.x} y={n.y + 5} fill="#cfe2ff" fontSize={15}
            textAnchor="middle" pointerEvents="none">{n.label}</text>
        </g>
      ))}
      <circle cx={CX} cy={CY} r={52} fill="#16233f" stroke="#7dd3fc" strokeWidth={2} />
      <text x={CX} y={CY - 6} fill="#fff" fontSize={19} fontWeight={700}
        textAnchor="middle">核心</text>
      <text x={CX} y={CY + 20} fill="#fff" fontSize={15} fontWeight={700}
        textAnchor="middle">枢纽</text>
    </svg>
  );
}
