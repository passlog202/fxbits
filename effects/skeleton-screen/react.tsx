export default function SkeletonScreen() {
  const block = (style: React.CSSProperties) =>
    <div className="fx-block" style={style} />;
  return (<>
    <style>{`.fx-block{position:relative;overflow:hidden;border-radius:10px;background:#1c2539}
      .fx-block::after{content:"";position:absolute;inset:0;transform:translateX(-100%);
        background:linear-gradient(100deg,transparent,rgba(160,190,255,.16),transparent);
        animation:fx-shimmer 1.6s ease-in-out infinite}
      @keyframes fx-shimmer{60%,100%{transform:translateX(100%)}}
      @media (prefers-reduced-motion: reduce){.fx-block::after{animation:none}}`}</style>
    <div role="status" aria-label="内容加载中" style={{ width:'min(380px,90vw)', background:'#121722',
      border:'1px solid #26304a', borderRadius:20, padding:22 }}>
      <div style={{ display:'flex', gap:14, alignItems:'center', marginBottom:18 }}>
        {block({ width:52, height:52, borderRadius:'50%', flex:'none' })}
        <div style={{ flex:1 }}>{block({ height:14, width:'60%', marginBottom:10 })}
          {block({ height:14, width:'40%' })}</div>
      </div>
      {block({ height:150, borderRadius:14, marginBottom:16 })}
      {block({ height:14, width:'85%', marginBottom:10 })}
      {block({ height:14, width:'60%' })}
    </div></>);
}
