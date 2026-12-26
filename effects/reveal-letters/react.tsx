'use client';
export default function RevealLetters({ text = '逐字浮现的效果', stepMs = 70 }: { text?: string; stepMs?: number }) {
  return (<>
    <style>{`.fx-reveal span{display:inline-block;opacity:0;transform:translateY(.45em);animation:fx-rise .7s cubic-bezier(.2,.7,.2,1) forwards}
      @keyframes fx-rise{to{opacity:1;transform:none}}
      @media (prefers-reduced-motion: reduce){.fx-reveal span{animation:none;opacity:1;transform:none}}`}</style>
    <span className="fx-reveal" aria-label={text}>
      {[...text].map((c, i) => <span key={i} aria-hidden="true" style={{ animationDelay: `${i * stepMs}ms` }}>{c}</span>)}
    </span></>);
}
