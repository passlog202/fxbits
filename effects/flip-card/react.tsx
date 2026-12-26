'use client';
import { useState } from 'react';
export default function FlipCard({ front, back }: { front: React.ReactNode; back: React.ReactNode }) {
  const [flipped, setFlipped] = useState(false);
  return (<>
    <style>{`.fx-flip{perspective:1200px;cursor:pointer;background:none;border:0;padding:0}
      .fx-flip-inner{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .8s cubic-bezier(.3,.7,.25,1)}
      .fx-flip:hover .fx-flip-inner,.fx-flip.flipped .fx-flip-inner{transform:rotateY(180deg)}
      .fx-face{position:absolute;inset:0;border-radius:24px;padding:30px;backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:hidden}
      .fx-back{transform:rotateY(180deg)}
      @media (prefers-reduced-motion: reduce){.fx-flip-inner{transition:none}}`}</style>
    <button className={'fx-flip' + (flipped ? ' flipped' : '')} aria-label="翻转卡片"
      onClick={() => setFlipped(f => !f)} style={{ width: 340, height: 440 }}>
      <span className="fx-flip-inner" style={{ display: 'block' }}>
        <span className="fx-face" style={{ background: 'linear-gradient(160deg,#3b5bff,#7c3aed 60%,#db2777)', color: '#fff', textAlign: 'left' }}>{front}</span>
        <span className="fx-face fx-back" style={{ background: '#141b2e', border: '1px solid #2b3a5f', color: '#e6e9f0', textAlign: 'left' }}>{back}</span>
      </span></button></>);
}
