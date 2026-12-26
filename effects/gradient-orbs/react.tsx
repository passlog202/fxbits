export default function GradientOrbs() {
  return (<>
    <style>{`.fx-orb{position:fixed;border-radius:50%;filter:blur(60px);z-index:-1;pointer-events:none;
        animation:fx-drift 16s ease-in-out infinite alternate}
      .fx-orb.a{width:44vmin;height:44vmin;left:-8vmin;top:-10vmin;opacity:.55;
        background:radial-gradient(circle,#4f7cff,transparent 65%)}
      .fx-orb.b{width:38vmin;height:38vmin;right:-6vmin;top:22vh;opacity:.45;animation-duration:20s;
        background:radial-gradient(circle,#b45cff,transparent 65%)}
      .fx-orb.c{width:34vmin;height:34vmin;left:32vw;bottom:-14vmin;opacity:.35;animation-duration:24s;
        background:radial-gradient(circle,#2fd4c4,transparent 65%)}
      @keyframes fx-drift{from{transform:translate(0,0) scale(1)}to{transform:translate(6vmin,4vmin) scale(1.15)}}
      @media (max-width:640px){.fx-orb{filter:blur(38px)}}
      @media (prefers-reduced-motion: reduce){.fx-orb{animation:none}}`}</style>
    <i className="fx-orb a" aria-hidden="true" /><i className="fx-orb b" aria-hidden="true" />
    <i className="fx-orb c" aria-hidden="true" /></>);
}
