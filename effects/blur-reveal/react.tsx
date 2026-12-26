'use client';
export default function BlurReveal({ text = '从模糊到清晰', stepMs = 90 }: { text?: string; stepMs?: number }) {
  return (<>
    <style>{`.fx-blur span{display:inline-block;opacity:0;filter:blur(14px);transform:translateY(.35em);
        animation:fx-focus .9s cubic-bezier(.2,.7,.2,1) forwards}
      @keyframes fx-focus{to{opacity:1;filter:blur(0);transform:none}}
      @media (prefers-reduced-motion: reduce){.fx-blur span{animation:none;opacity:1;filter:none;transform:none}}`}</style>
    <span className="fx-blur" aria-label={text}>
      {[...text].map((c, i) => <span key={i} aria-hidden="true" style={{ animationDelay: `${i*stepMs}ms` }}>{c}</span>)}
    </span></>);
}
