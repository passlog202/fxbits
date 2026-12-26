export default function SnapScroll({ screens }: { screens: { title: string; text: string; bg: string }[] }) {
  return (<>
    <style>{`.fx-snap{height:100vh;height:100dvh;overflow-y:auto;scroll-snap-type:y mandatory;scroll-behavior:smooth}
      .fx-snap section{height:100%;scroll-snap-align:start;display:grid;place-items:center;text-align:center;
        padding:24px;box-sizing:border-box}
      .fx-snap h2{font-size:clamp(36px,8vw,72px);margin:0 0 14px}
      .fx-snap p{color:rgba(235,240,255,.85);font-size:17px;margin:0}
      @media (prefers-reduced-motion: reduce){.fx-snap{scroll-behavior:auto;scroll-snap-type:y proximity}}`}</style>
    <div className="fx-snap">
      {screens.map(s => <section key={s.title} style={{ background: s.bg }}>
        <div><h2>{s.title}</h2><p>{s.text}</p></div></section>)}
    </div></>);
}
