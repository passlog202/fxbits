export default function StatsCard({ label = '本月访问量', value = '128,430',
  delta = '▲ 12.5%', points = '0,50 40,44 80,48 120,34 160,38 200,24 240,28 280,12' }:
  { label?: string; value?: string; delta?: string; points?: string }) {
  const line = 'M' + points.split(' ').join(' L');
  return (<>
    <style>{`.fx-stats-card{width:min(320px,90vw);background:#121722;border:1px solid #26304a;
        border-radius:20px;padding:24px;box-shadow:0 20px 50px rgba(0,0,0,.4)}
      .fx-spark{width:100%;height:64px;margin-top:16px;display:block}
      .fx-spark .line{fill:none;stroke:#4f7cff;stroke-width:2.5;stroke-linecap:round;
        stroke-dasharray:600;stroke-dashoffset:600;animation:fx-draw 1.6s .2s ease forwards}
      .fx-spark .area{opacity:0;animation:fx-fade 1s 1s ease forwards}
      @keyframes fx-draw{to{stroke-dashoffset:0}}
      @keyframes fx-fade{to{opacity:1}}
      @media (prefers-reduced-motion: reduce){.fx-spark .line{animation:none;stroke-dashoffset:0}
        .fx-spark .area{animation:none;opacity:1}}`}</style>
    <section className="fx-stats-card">
      <p style={{color:'#9aa4b5',fontSize:13,margin:'0 0 8px'}}>{label}</p>
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <span style={{fontSize:38,fontWeight:800,fontVariantNumeric:'tabular-nums'}}>{value}</span>
        <span style={{fontSize:12,fontWeight:700,color:'#2fd4c4',
          background:'rgba(47,212,196,.13)',padding:'3px 9px',borderRadius:999}}>{delta}</span></div>
      <svg className="fx-spark" viewBox="0 0 280 64" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="fx-grad-r" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4f7cff" stopOpacity=".35" />
          <stop offset="1" stopColor="#4f7cff" stopOpacity="0" /></linearGradient></defs>
        <path className="area" fill="url(#fx-grad-r)" d={line + ' L280,64 L0,64 Z'} />
        <path className="line" d={line} />
      </svg>
    </section></>);
}
