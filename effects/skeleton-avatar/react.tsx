export default function SkeletonAvatar() {
  return (<>
    <style>{`.fx-ava{background:#121722;border:1px solid #26304a;border-radius:20px;padding:24px}
      .fx-ava .stack{display:flex;margin-bottom:20px}
      .fx-ava .stack i{width:52px;height:52px;border-radius:50%;border:3px solid #121722;margin-left:-14px;animation:fx-breathe 1.8s ease-in-out infinite}
      .fx-ava .stack i:first-child{margin-left:0}
      .fx-ava .stack i:nth-child(1){background:linear-gradient(135deg,#4f7cff,#7a4fff)}
      .fx-ava .stack i:nth-child(2){background:linear-gradient(135deg,#2fd4c4,#2f8fff);animation-delay:.2s}
      .fx-ava .stack i:nth-child(3){background:linear-gradient(135deg,#ff9f43,#ff4d7e);animation-delay:.4s}
      .fx-ava .stack i:nth-child(4){background:linear-gradient(135deg,#ffd166,#ff9f43);animation-delay:.6s}
      @keyframes fx-breathe{0%,100%{opacity:.55;transform:scale(.96)}50%{opacity:1;transform:scale(1)}}
      .fx-ava .bar{height:14px;border-radius:7px;margin-bottom:12px;overflow:hidden;position:relative;background:#1c2539}
      .fx-ava .bar::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent,rgba(160,185,240,.28),transparent);transform:translateX(-100%);animation:fx-shimmer 1.6s ease-in-out infinite}
      @keyframes fx-shimmer{to{transform:translateX(100%)}}
      .fx-ava .bar.short{width:55%}
      @media (prefers-reduced-motion: reduce){.fx-ava i,.fx-ava .bar::after{animation:none}}`}</style>
    <div className="fx-ava" role="status" aria-label="成员加载中">
      <div className="stack" aria-hidden="true"><i/><i/><i/><i/></div>
      <div className="bar" aria-hidden="true"/>
      <div className="bar short" aria-hidden="true"/>
    </div></>);
}
