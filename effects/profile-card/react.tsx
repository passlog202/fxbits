export default function ProfileCard({ name = 'Kang', initial = 'K',
  role = '软件工程大四 · AI 工具实测', stats = [['128','帖子'],['4.2k','关注者'],['36','项目']] }:
  { name?: string; initial?: string; role?: string; stats?: [string,string][] }) {
  return (<>
    <style>{`.fx-profile{width:min(340px,90vw);background:#121722;border:1px solid #26304a;border-radius:24px;
        overflow:hidden;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.45)}
      .fx-banner{height:96px;background:linear-gradient(120deg,#4f7cff,#b45cff 55%,#ff6b9d)}
      .fx-avatar{width:88px;height:88px;border-radius:50%;margin:-44px auto 0;position:relative;
        background:linear-gradient(140deg,#2fd4c4,#4f7cff);border:4px solid #121722;
        display:grid;place-items:center;font-size:34px;font-weight:800;color:#fff}
      .fx-follow{transition:transform .2s,filter .2s}
      .fx-follow:hover{transform:translateY(-2px);filter:brightness(1.12)}
      @media (prefers-reduced-motion: reduce){.fx-follow{transition:none}}`}</style>
    <section className="fx-profile">
      <div className="fx-banner" /><div className="fx-avatar" aria-hidden="true">{initial}</div>
      <h2 style={{margin:'12px 0 4px'}}>{name}</h2>
      <p style={{color:'#9aa4b5',margin:'0 24px',fontSize:14,lineHeight:1.6}}>{role}</p>
      <div style={{display:'flex',justifyContent:'center',gap:36,margin:'20px 0'}}>
        {stats.map(([v,l]) => <div key={l}><b style={{display:'block',fontSize:19}}>{v}</b>
          <span style={{color:'#9aa4b5',fontSize:12}}>{l}</span></div>)}</div>
      <button className="fx-follow" style={{margin:'0 24px 24px',width:'calc(100% - 48px)',padding:12,
        border:0,borderRadius:12,cursor:'pointer',color:'#fff',fontSize:15,fontWeight:700,
        background:'linear-gradient(90deg,#4f7cff,#7a4fff)'}}>关注</button>
    </section></>);
}
