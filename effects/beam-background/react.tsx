export default function BeamBackground() {
  return (<>
    <style>{`.fx-beams{position:fixed;inset:0;z-index:-1;overflow:hidden;
        -webkit-mask-image:linear-gradient(180deg,#000 30%,transparent 92%);
        mask-image:linear-gradient(180deg,#000 30%,transparent 92%)}
      .fx-beams i{position:absolute;top:-22%;height:125%;width:130px;border-radius:999px;
        background:linear-gradient(180deg,rgba(150,190,255,.34),rgba(120,160,255,.05) 70%,transparent);
        filter:blur(16px);transform:rotate(16deg);transform-origin:top center;will-change:transform}
      .fx-beams i:nth-child(1){left:14%;animation:fx-sway 11s ease-in-out infinite alternate}
      .fx-beams i:nth-child(2){left:42%;width:190px;opacity:.8;animation:fx-sway 15s ease-in-out infinite alternate-reverse}
      .fx-beams i:nth-child(3){left:68%;animation:fx-sway 13s ease-in-out infinite alternate}
      .fx-beams i:nth-child(4){left:86%;width:90px;opacity:.6;animation:fx-sway 17s ease-in-out infinite alternate-reverse}
      @keyframes fx-sway{from{transform:rotate(11deg)}to{transform:rotate(21deg)}}
      @media (max-width:640px){.fx-beams i{filter:blur(10px);opacity:.7}}
      @media (prefers-reduced-motion: reduce){.fx-beams i{animation:none}}`}</style>
    <div className="fx-beams" aria-hidden="true"><i /><i /><i /><i /></div></>);
}
