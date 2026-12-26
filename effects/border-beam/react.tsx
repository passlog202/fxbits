export default function BorderBeamCard({ children }: { children: React.ReactNode }) {
  return (<>
    <style>{`@property --fx-a{syntax:'<angle>';initial-value:0deg;inherits:false}
      .fx-beam{position:relative;border-radius:20px;background:#121722;border:1px solid #26304a}
      .fx-beam::before{content:"";position:absolute;inset:-1px;border-radius:21px;padding:1.5px;
        background:conic-gradient(from var(--fx-a),transparent 0 78%,#4f7cff 88%,#b45cff 94%,transparent 100%);
        -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);
        -webkit-mask-composite:xor;mask-composite:exclude;animation:fx-spin 3.2s linear infinite}
      @keyframes fx-spin{to{--fx-a:360deg}}
      @media (prefers-reduced-motion: reduce){.fx-beam::before{animation:none}}`}</style>
    <section className="fx-beam" style={{ padding: 28 }}>{children}</section></>);
}
