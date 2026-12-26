export default function GrainGradient() {
  return (<>
    <style>{`.fx-grain{position:fixed;inset:-50%;z-index:40;pointer-events:none;opacity:.5;
        animation:fx-grain-shift 1.2s steps(4) infinite}
      @keyframes fx-grain-shift{0%{transform:translate(0,0)}25%{transform:translate(-2%,1.5%)}
        50%{transform:translate(1.5%,-1%)}75%{transform:translate(-1%,-2%)}100%{transform:translate(0,0)}}
      @media (prefers-reduced-motion: reduce){.fx-grain{animation:none}}`}</style>
    <svg className="fx-grain" aria-hidden="true">
      <filter id="fx-noise"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" /></filter>
      <rect width="100%" height="100%" filter="url(#fx-noise)" opacity="0.16" /></svg></>);
}
