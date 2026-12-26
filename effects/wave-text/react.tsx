'use client';
export default function WaveText({ text = '波浪一样起伏', stepMs = 110 }: { text?: string; stepMs?: number }) {
  return (<>
    <style>{`.fx-wave span{display:inline-block;animation:fx-bob 1.8s ease-in-out infinite}
      @keyframes fx-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-.22em)}}
      @media (prefers-reduced-motion: reduce){.fx-wave span{animation:none}}`}</style>
    <span className="fx-wave" aria-label={text}>
      {[...text].map((c, i) => <span key={i} aria-hidden="true" style={{ animationDelay: `${i * stepMs}ms` }}>{c}</span>)}
    </span></>);
}
