export default function NeonText({ children }: { children: React.ReactNode }) {
  return (<>
    <style>{`.fx-neon{font-weight:800;letter-spacing:.14em;color:#eaf6ff;
        text-shadow:0 0 6px rgba(140,220,255,.9),0 0 18px rgba(64,180,255,.75),0 0 42px rgba(64,140,255,.55),0 0 84px rgba(90,80,255,.45);
        animation:fx-neon-breathe 3.6s ease-in-out infinite}
      @keyframes fx-neon-breathe{0%,100%{opacity:1}48%{opacity:.92}52%{opacity:.78}56%{opacity:.95}}
      @media (prefers-reduced-motion: reduce){.fx-neon{animation:none}}`}</style>
    <span className="fx-neon">{children}</span></>);
}
