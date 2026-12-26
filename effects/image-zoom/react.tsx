export default function ImageZoom({ title, desc, children }:
  { title: string; desc: string; children?: React.ReactNode }) {
  return (<>
    <style>{`.fx-zoom{position:relative;aspect-ratio:4/3;border-radius:22px;overflow:hidden;
        cursor:pointer;border:1px solid #26304a;margin:0}
      .fx-zoom .img{position:absolute;inset:0;transition:transform .8s cubic-bezier(.2,.7,.2,1);
        background:radial-gradient(420px 300px at 22% 18%,rgba(255,209,102,.85),transparent 60%),
          radial-gradient(520px 380px at 82% 85%,rgba(180,92,255,.8),transparent 62%),
          linear-gradient(150deg,#2745c9,#0e6e6e)}
      .fx-zoom:hover .img,.fx-zoom:focus-within .img{transform:scale(1.1)}
      .fx-zoom .shade{position:absolute;inset:0;opacity:.55;transition:opacity .5s;
        background:linear-gradient(180deg,transparent 42%,rgba(4,7,13,.88))}
      .fx-zoom:hover .shade{opacity:1}
      .fx-zoom figcaption{position:absolute;left:24px;right:24px;bottom:20px;
        transform:translateY(8px);transition:transform .5s cubic-bezier(.2,.7,.2,1)}
      .fx-zoom:hover figcaption{transform:none}
      .fx-zoom p{margin:0;color:#c6cede;font-size:14px;opacity:0;transition:opacity .5s .05s}
      .fx-zoom:hover p{opacity:1}
      @media (hover:none){.fx-zoom p{opacity:1}.fx-zoom figcaption{transform:none}.fx-zoom .shade{opacity:1}}
      @media (prefers-reduced-motion: reduce){.fx-zoom .img,.fx-zoom figcaption{transition:none}}`}</style>
    <figure className="fx-zoom" tabIndex={0}>
      {children ?? <div className="img" role="img" aria-label="渐变占位图" />}
      <div className="shade" />
      <figcaption><h3 style={{ margin:'0 0 4px', fontSize:22 }}>{title}</h3><p>{desc}</p></figcaption>
    </figure></>);
}
