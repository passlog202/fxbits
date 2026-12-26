export default function PulseLoader() {
  return (<>
    <style>{`.fx-pulse{position:relative;width:90px;height:90px}
      .fx-pulse .core{position:absolute;inset:33px;border-radius:50%;background:linear-gradient(135deg,#4f7cff,#7a4fff);box-shadow:0 0 26px rgba(79,124,255,.65)}
      .fx-pulse i{position:absolute;inset:0;border-radius:50%;border:2px solid rgba(110,150,255,.75);animation:fx-ring 2s ease-out infinite}
      .fx-pulse i:nth-child(2){animation-delay:.65s}
      .fx-pulse i:nth-child(3){animation-delay:1.3s}
      @keyframes fx-ring{0%{transform:scale(.28);opacity:.9}100%{transform:scale(1);opacity:0}}
      @media (prefers-reduced-motion: reduce){.fx-pulse i{animation:none;opacity:.35;transform:scale(.7)}}`}</style>
    <div className="fx-pulse" role="status" aria-label="加载中"><i/><i/><i/><span className="core"/></div></>);
}
