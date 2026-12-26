export default function Highlighter({ children }: { children: React.ReactNode }) {
  return (<>
    <style>{`.fx-mark{position:relative;white-space:nowrap;padding:0 .12em}
      .fx-mark::before{content:"";position:absolute;inset:12% -2% 6% -2%;z-index:-1;border-radius:3px;
        background:linear-gradient(100deg,rgba(255,196,0,0),rgba(255,196,0,.85) 6%,rgba(255,170,0,.8) 94%,rgba(255,170,0,0));
        transform:scaleX(0) rotate(-1.2deg);transform-origin:0 50%;
        animation:fx-swipe .8s .4s cubic-bezier(.2,.7,.2,1) forwards}
      @keyframes fx-swipe{to{transform:scaleX(1) rotate(-1.2deg)}}
      @media (prefers-reduced-motion: reduce){.fx-mark::before{animation:none;transform:scaleX(1) rotate(-1.2deg)}}`}</style>
    <span className="fx-mark">{children}</span></>);
}
