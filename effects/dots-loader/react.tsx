export default function DotsLoader() {
  return (<>
    <style>{`.fx-dots{display:flex;gap:12px;align-items:flex-end;height:56px}
      .fx-dot{display:flex;flex-direction:column;align-items:center;gap:8px}
      .fx-dot i{width:16px;height:16px;border-radius:50%;
        background:linear-gradient(145deg,#6f97ff,#7a4fff);
        animation:fx-bounce 1s cubic-bezier(.28,.84,.42,1) infinite}
      .fx-dot b{width:18px;height:5px;border-radius:50%;background:rgba(90,120,255,.35);
        filter:blur(2px);animation:fx-shadow 1s cubic-bezier(.28,.84,.42,1) infinite}
      .fx-dot:nth-child(2) i,.fx-dot:nth-child(2) b{animation-delay:.14s}
      .fx-dot:nth-child(3) i,.fx-dot:nth-child(3) b{animation-delay:.28s}
      @keyframes fx-bounce{0%,100%{transform:translateY(0) scale(1.08,.92)}
        35%{transform:translateY(-22px) scale(.96,1.05)}55%{transform:translateY(0) scale(1.1,.9)}}
      @keyframes fx-shadow{0%,55%,100%{transform:scaleX(1);opacity:.9}35%{transform:scaleX(.55);opacity:.45}}
      @media (prefers-reduced-motion: reduce){.fx-dot i,.fx-dot b{animation:none}}`}</style>
    <div className="fx-dots" role="status" aria-label="加载中">
      {[0,1,2].map(i => <span key={i} className="fx-dot"><i /><b /></span>)}
    </div></>);
}
