'use client';
export default function MusicCard({ title = '夜空中最亮的星', artist = '逃跑计划',
  progress = 38 }: { title?: string; artist?: string; progress?: number }) {
  return (<>
    <style>{`.fx-music{width:min(360px,92vw);background:#121722;border:1px solid #26304a;border-radius:24px;
        padding:26px;box-shadow:0 24px 60px rgba(0,0,0,.45)}
      .fx-vinyl{flex:none;width:92px;height:92px;border-radius:50%;position:relative;
        background:repeating-radial-gradient(circle,#1a1f2b 0 2px,#11151f 2px 4px);
        box-shadow:0 10px 28px rgba(0,0,0,.55);animation:fx-spin 6s linear infinite}
      .fx-vinyl::before{content:"";position:absolute;inset:31px;border-radius:50%;
        background:linear-gradient(140deg,#b45cff,#4f7cff)}
      .fx-vinyl::after{content:"";position:absolute;inset:43px;border-radius:50%;background:#0b0e14}
      @keyframes fx-spin{to{transform:rotate(360deg)}}
      .fx-eq{display:flex;gap:3px;align-items:flex-end;height:22px;margin-top:12px}
      .fx-eq i{width:4px;border-radius:2px;background:linear-gradient(180deg,#2fd4c4,#4f7cff);
        animation:fx-eq .7s ease-in-out infinite alternate}
      @keyframes fx-eq{from{height:22%}to{height:100%}}
      @media (prefers-reduced-motion: reduce){.fx-vinyl,.fx-eq i{animation:none}}`}</style>
    <section className="fx-music">
      <div style={{display:'flex',gap:18,alignItems:'center'}}>
        <div className="fx-vinyl" aria-hidden="true" />
        <div><h2 style={{margin:'0 0 4px',fontSize:19}}>{title}</h2>
          <p style={{color:'#9aa4b5',margin:0,fontSize:14}}>{artist}</p>
          <div className="fx-eq" aria-hidden="true">
            {Array.from({length:14}, (_, i) => <i key={i} style={{
              animationDelay: `${i*0.07}s`,
              animationDuration: `${.45+((i*37)%50)/100}s` }} />)}
          </div></div></div>
      <div style={{height:5,borderRadius:3,background:'#26304a',margin:'22px 0 8px',overflow:'hidden'}}>
        <i style={{display:'block',height:'100%',width:`${progress}%`,borderRadius:3,
          background:'linear-gradient(90deg,#4f7cff,#b45cff)'}} /></div>
    </section></>);
}
