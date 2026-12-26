export default function WeatherCard({ city = '广州', temp = 28, cond = '晴，微风，适合出门',
  days = [['周五',29],['周六',27],['周日',25],['周一',26],['周二',30]] as [string,number][] }:
  { city?: string; temp?: number; cond?: string; days?: [string,number][] }) {
  return (<>
    <style>{`.fx-weather{position:relative;width:min(340px,90vw);border-radius:26px;padding:28px;overflow:hidden;
        background:linear-gradient(165deg,#2b6cb0,#4299e1 45%,#90cdf4);color:#fff;
        box-shadow:0 24px 60px rgba(43,108,176,.45)}
      .fx-sun{position:absolute;right:26px;top:26px;width:64px;height:64px;border-radius:50%;
        background:radial-gradient(circle,#fff7cc,#ffd166 60%,#ffb703);
        box-shadow:0 0 44px 14px rgba(255,209,102,.55);animation:fx-pulse 4s ease-in-out infinite alternate}
      @keyframes fx-pulse{from{transform:scale(1)}to{transform:scale(1.07)}}
      .fx-cloud{position:absolute;background:rgba(255,255,255,.92);border-radius:999px;filter:blur(1px);
        animation:fx-drift-c 11s ease-in-out infinite alternate}
      .fx-cloud::before,.fx-cloud::after{content:"";position:absolute;background:inherit;border-radius:50%}
      .fx-cloud.a{width:96px;height:30px;right:70px;top:78px}
      .fx-cloud.a::before{width:44px;height:44px;left:14px;top:-22px}
      .fx-cloud.a::after{width:32px;height:32px;right:12px;top:-15px}
      .fx-cloud.b{width:70px;height:22px;left:24px;top:130px;opacity:.75;animation-duration:14s}
      .fx-cloud.b::before{width:32px;height:32px;left:10px;top:-16px}
      .fx-cloud.b::after{width:24px;height:24px;right:9px;top:-11px}
      @keyframes fx-drift-c{from{transform:translateX(-8px)}to{transform:translateX(14px)}}
      @media (prefers-reduced-motion: reduce){.fx-sun,.fx-cloud{animation:none}}`}</style>
    <section className="fx-weather">
      <i className="fx-sun" aria-hidden="true" /><i className="fx-cloud a" aria-hidden="true" />
      <i className="fx-cloud b" aria-hidden="true" />
      <p style={{margin:0,opacity:.92}}>{city} · 今天</p>
      <p style={{fontSize:76,fontWeight:800,lineHeight:1.05,margin:'6px 0 2px'}}>{temp}°</p>
      <p style={{margin:'0 0 22px'}}>{cond}</p>
      <div style={{display:'flex',justifyContent:'space-between',background:'rgba(255,255,255,.16)',
        border:'1px solid rgba(255,255,255,.25)',borderRadius:16,padding:'14px 16px'}}>
        {days.map(([d,t]) => <div key={d} style={{textAlign:'center',fontSize:13}}>{d}
          <b style={{display:'block',fontSize:15,marginTop:3}}>{t}°</b></div>)}
      </div>
    </section></>);
}
