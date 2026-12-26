export default function WaveLines() {
  const wave = (cls: string, fill: string, y: number) => (
    <svg key={cls} className={cls} viewBox="0 0 2880 320" preserveAspectRatio="none"
      style={{ position: 'absolute', bottom: 0, left: 0, width: '200%', height: '100%' }}>
      <path fill={fill} d={`M0,${y} C360,${y-96} 720,${y+96} 1080,${y} C1440,${y-96} 1800,${y+96} 2160,${y} C2520,${y-96} 2700,${y-32} 2880,${y} L2880,320 L0,320 Z`} />
    </svg>);
  return (<>
    <style>{`.fx-waves{position:fixed;left:0;right:0;bottom:0;height:46vh;z-index:-1;overflow:hidden}
      .fx-waves .w1{animation:fx-drift 14s linear infinite;opacity:.5}
      .fx-waves .w2{animation:fx-drift 22s linear infinite reverse;opacity:.35}
      .fx-waves .w3{animation:fx-drift 32s linear infinite;opacity:.22}
      @keyframes fx-drift{to{transform:translateX(-50%)}}
      @media (prefers-reduced-motion: reduce){.fx-waves svg{animation:none}}`}</style>
    <div className="fx-waves" aria-hidden="true">
      {wave('w3', '#2563eb', 192)}{wave('w2', '#0891b2', 224)}{wave('w1', '#4f7cff', 256)}
    </div></>);
}
