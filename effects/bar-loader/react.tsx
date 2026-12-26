export default function BarLoader() {
  return (<>
    <style>{`.fx-bars{display:flex;align-items:center;gap:6px;height:56px}
      .fx-bars i{width:7px;height:44px;border-radius:4px;background:linear-gradient(180deg,#7ea2ff,#7a4fff);animation:fx-eq 1s ease-in-out infinite}
      .fx-bars i:nth-child(2){animation-delay:.12s;background:linear-gradient(180deg,#5fd4c4,#2f8fff)}
      .fx-bars i:nth-child(3){animation-delay:.24s;background:linear-gradient(180deg,#c49aff,#7a4fff)}
      .fx-bars i:nth-child(4){animation-delay:.36s;background:linear-gradient(180deg,#ffb3c6,#ff4d7e)}
      .fx-bars i:nth-child(5){animation-delay:.48s;background:linear-gradient(180deg,#ffd166,#ff9f43)}
      @keyframes fx-eq{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}
      @media (prefers-reduced-motion: reduce){.fx-bars i{animation:none;transform:scaleY(.65)}}`}</style>
    <div className="fx-bars" role="status" aria-label="加载中"><i/><i/><i/><i/><i/></div></>);
}
