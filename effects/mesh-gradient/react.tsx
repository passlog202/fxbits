export default function MeshGradient() {
  return (<>
    <style>{`.fx-mesh{position:fixed;inset:0;z-index:-1;overflow:hidden;background:#0a0d18;filter:saturate(1.15)}
      .fx-mesh i{position:absolute;width:55vmax;height:55vmax;border-radius:50%;filter:blur(90px);opacity:.55;will-change:transform}
      .fx-mesh i:nth-child(1){background:#3b5bff;left:-12%;top:-18%;animation:fx-drift1 18s ease-in-out infinite alternate}
      .fx-mesh i:nth-child(2){background:#9333ea;right:-14%;top:-8%;animation:fx-drift2 22s ease-in-out infinite alternate}
      .fx-mesh i:nth-child(3){background:#0ea5a4;left:22%;bottom:-32%;animation:fx-drift1 26s ease-in-out infinite alternate-reverse}
      .fx-mesh i:nth-child(4){background:#f472b6;width:34vmax;height:34vmax;right:16%;bottom:-12%;opacity:.38;animation:fx-drift2 20s ease-in-out infinite alternate-reverse}
      @keyframes fx-drift1{to{transform:translate(9vw,7vh) scale(1.12)}}
      @keyframes fx-drift2{to{transform:translate(-8vw,10vh) scale(.9)}}
      @media (max-width:640px){.fx-mesh i{filter:blur(50px);opacity:.45}}
      @media (prefers-reduced-motion: reduce){.fx-mesh i{animation:none}}`}</style>
    <div className="fx-mesh" aria-hidden="true"><i /><i /><i /><i /></div></>);
}
