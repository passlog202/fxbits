export default function GlitchText({ text = 'GLITCH' }: { text?: string }) {
  return (<>
    <style>{`.fx-glitch{position:relative;font-weight:900;letter-spacing:.06em}
      .fx-glitch::before,.fx-glitch::after{content:attr(data-text);position:absolute;inset:0;opacity:0}
      .fx-glitch::before{color:#ff3b6b;animation:fx-g1 3.4s steps(1) infinite}
      .fx-glitch::after{color:#2fd4ff;animation:fx-g2 3.4s steps(1) infinite}
      @keyframes fx-g1{0%,86%,100%{opacity:0;transform:none}
        88%{opacity:.85;transform:translate(-4px,2px);clip-path:inset(12% 0 55% 0)}
        91%{opacity:.85;transform:translate(3px,-1px);clip-path:inset(60% 0 8% 0)}94%{opacity:0}}
      @keyframes fx-g2{0%,86%,100%{opacity:0;transform:none}
        88%{opacity:.85;transform:translate(4px,-2px);clip-path:inset(45% 0 30% 0)}
        92%{opacity:.85;transform:translate(-3px,1px);clip-path:inset(5% 0 78% 0)}95%{opacity:0}}
      @media (prefers-reduced-motion: reduce){.fx-glitch::before,.fx-glitch::after{animation:none;opacity:0}}`}</style>
    <span className="fx-glitch" data-text={text}>{text}</span></>);
}
