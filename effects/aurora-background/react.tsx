export default function AuroraBackground() {
  return (
    <>
      <style>{`
        .fx-aurora{position:fixed;inset:0;z-index:-1;filter:blur(70px);opacity:.75;overflow:hidden}
        .fx-aurora i{position:absolute;width:55vmax;height:55vmax;border-radius:50%}
        .fx-aurora i:nth-child(1){background:#2745c9;left:-15%;top:-25%;animation:fx-drift 16s ease-in-out infinite alternate}
        .fx-aurora i:nth-child(2){background:#7a2ea0;right:-18%;top:-10%;animation:fx-drift 20s ease-in-out infinite alternate-reverse}
        .fx-aurora i:nth-child(3){background:#0e6e6e;left:25%;bottom:-35%;animation:fx-drift 24s ease-in-out infinite alternate}
        @keyframes fx-drift{to{transform:translate(6vmax,4vmax) scale(1.15)}}
        @media (max-width:640px){.fx-aurora{filter:blur(45px);opacity:.6}}
        @media (prefers-reduced-motion: reduce){.fx-aurora i{animation:none}}
      `}</style>
      <div className="fx-aurora" aria-hidden="true"><i /><i /><i /></div>
    </>
  );
}
