export default function OutlineText({ text = '描边填充' }: { text?: string }) {
  return (<>
    <style>{`.fx-outline{position:relative;display:inline-block;font-weight:900;letter-spacing:.05em;
        color:transparent;-webkit-text-stroke:2px #7d8db3}
      .fx-outline::after{content:attr(data-text);position:absolute;inset:0;
        background:linear-gradient(95deg,#4f7cff,#b45cff 55%,#2fd4c4);
        -webkit-background-clip:text;background-clip:text;color:transparent;
        clip-path:inset(0 100% 0 0);transition:clip-path .65s cubic-bezier(.65,0,.2,1)}
      .fx-outline:hover::after,.fx-outline:focus-visible::after{clip-path:inset(0 0 0 0)}
      @media (prefers-reduced-motion: reduce){.fx-outline::after{transition:none}}`}</style>
    <span className="fx-outline" data-text={text} tabIndex={0}>{text}</span></>);
}
