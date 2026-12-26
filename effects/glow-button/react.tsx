export default function GlowButton({ children }: { children: React.ReactNode }) {
  return (<>
    <style>{`.fx-glow-btn{border:0;cursor:pointer;border-radius:999px;font-weight:800;color:#fff;
        background:linear-gradient(100deg,#4f7cff,#8b3dff);
        box-shadow:0 8px 32px rgba(99,91,255,.55),0 2px 10px rgba(79,124,255,.5);
        transition:transform .25s ease,box-shadow .25s ease;animation:fx-glow-breathe 2.8s ease-in-out infinite}
      .fx-glow-btn:hover{transform:translateY(-2px) scale(1.03);box-shadow:0 14px 48px rgba(139,61,255,.75),0 4px 16px rgba(79,124,255,.65)}
      .fx-glow-btn:active{transform:scale(.98)}
      @keyframes fx-glow-breathe{0%,100%{filter:brightness(1)}50%{filter:brightness(1.13)}}
      @media (prefers-reduced-motion: reduce){.fx-glow-btn{animation:none;transition:none}}`}</style>
    <button className="fx-glow-btn" style={{ padding: '17px 46px', fontSize: 17 }}>{children}</button></>);
}
