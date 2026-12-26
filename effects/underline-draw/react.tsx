export default function UnderlineDraw({ href = '#', children }: { href?: string; children: React.ReactNode }) {
  return (<>
    <style>{`.fx-link{position:relative;text-decoration:none;padding:4px 0}
      .fx-link::after{content:"";position:absolute;left:0;bottom:0;height:2px;width:100%;border-radius:2px;
        background:linear-gradient(90deg,#4f7cff,#b45cff);transform:scaleX(0);transform-origin:100% 50%;
        transition:transform .38s cubic-bezier(.65,0,.25,1)}
      .fx-link:hover::after,.fx-link:focus-visible::after{transform:scaleX(1);transform-origin:0 50%}
      @media (prefers-reduced-motion: reduce){.fx-link::after{transition:none}}`}</style>
    <a className="fx-link" href={href}>{children}</a></>);
}
