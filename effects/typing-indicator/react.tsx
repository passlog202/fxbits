export default function TypingIndicator() {
  return (<>
    <style>{`.fx-typing{position:relative;display:inline-flex;gap:7px;align-items:center;padding:18px 22px;border-radius:22px;background:#1b2334}
      .fx-typing::before,.fx-typing::after{content:"";position:absolute;border-radius:50%;background:#1b2334}
      .fx-typing::before{width:16px;height:16px;left:-4px;bottom:2px}
      .fx-typing::after{width:9px;height:9px;left:-13px;bottom:-4px}
      .fx-typing i{width:10px;height:10px;border-radius:50%;background:#8fa3c4;animation:fx-type 1.2s ease-in-out infinite}
      .fx-typing i:nth-child(2){animation-delay:.15s}
      .fx-typing i:nth-child(3){animation-delay:.3s}
      @keyframes fx-type{0%,60%,100%{transform:translateY(0);opacity:.45}30%{transform:translateY(-7px);opacity:1}}
      @media (prefers-reduced-motion: reduce){.fx-typing i{animation:none;opacity:.8}}`}</style>
    <div className="fx-typing" role="status" aria-label="对方正在输入"><i/><i/><i/></div></>);
}
