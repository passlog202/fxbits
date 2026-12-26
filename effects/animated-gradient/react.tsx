export default function AnimatedGradient({ children }: { children?: React.ReactNode }) {
  return (<>
    <style>{`.fx-flow-bg{background:linear-gradient(120deg,#1d2b8f,#5b21b6,#0f766e,#9d2c6e,#1d2b8f);
        background-size:300% 300%;animation:fx-flow 18s ease-in-out infinite}
      @keyframes fx-flow{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
      @media (prefers-reduced-motion: reduce){.fx-flow-bg{animation:none}}`}</style>
    <div className="fx-flow-bg" style={{ minHeight: '100vh' }}>{children}</div></>);
}
