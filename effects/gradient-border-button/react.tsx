export default function GradientBorderButton({ children }: { children: React.ReactNode }) {
  return (<>
    <style>{`@property --fx-a{syntax:'<angle>';initial-value:0deg;inherits:false}
      .fx-gb{border:0;cursor:pointer;padding:2px;border-radius:999px;
        background:conic-gradient(from var(--fx-a),#4f7cff,#b45cff,#2fd4c4,#ffd166,#4f7cff);
        animation:fx-rot 4s linear infinite;transition:transform .2s}
      .fx-gb:hover{transform:translateY(-2px)}
      .fx-gb:active{transform:scale(.97)}
      .fx-gb span{display:block;padding:14px 38px;border-radius:999px;background:#0e1320;
        color:#e6e9f0;font-weight:700}
      @keyframes fx-rot{to{--fx-a:360deg}}
      @media (prefers-reduced-motion: reduce){.fx-gb{animation:none}}`}</style>
    <button className="fx-gb"><span>{children}</span></button></>);
}
