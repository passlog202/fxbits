export default function ShineButton({ children }: { children: React.ReactNode }) {
  return (<>
    <style>{`.fx-shine{position:relative;overflow:hidden;border:0;cursor:pointer;border-radius:999px;
        font-weight:700;color:#fff;background:linear-gradient(100deg,#4f7cff,#7a4fff)}
      .fx-shine::after{content:"";position:absolute;top:0;bottom:0;width:45%;left:-60%;
        background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);
        transform:skewX(-20deg);animation:fx-sweep 2.6s ease-in-out infinite}
      @keyframes fx-sweep{55%,100%{left:120%}}
      @media (prefers-reduced-motion: reduce){.fx-shine::after{animation:none}}`}</style>
    <button className="fx-shine" style={{ padding: '16px 40px', fontSize: 17 }}>{children}</button></>);
}
