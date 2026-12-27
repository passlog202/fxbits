'use client';
import { useEffect, useRef } from 'react';

const CSS = `.fxhtp{margin:0;min-height:100vh;color:#e6e9f0;overflow-x:hidden;
       background:radial-gradient(900px 620px at 50% 38%,#1b2450,#0b0e14 68%);
       font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif}
  .fxhtp-main{min-height:100vh;display:grid;place-items:center;padding:28px 16px;box-sizing:border-box}
  .fxhtp-wrap{text-align:center}
  .fxhtp h1{font-size:clamp(28px,5vw,42px);margin:0 0 6px}
  .fxhtp-hint{color:#9fb0d0;margin:0 0 26px}
  .fxhtp-scene{perspective:1100px;display:grid;place-items:center;padding:18px}
  .fxhtp-card{--rx:0deg;--ry:0deg;--mx:50%;--my:50%;--ang:115deg;--glow:.35;
    position:relative;width:min(340px,86vw);aspect-ratio:340/480;border-radius:22px;
    transform:rotateX(var(--rx)) rotateY(var(--ry));transform-style:preserve-3d;
    background:linear-gradient(165deg,#232c52,#0d1120 62%);
    box-shadow:var(--shx,0px) 34px 70px rgba(0,0,0,.65),
      0 0 calc(26px + var(--glow)*54px) rgba(124,108,255,calc(.25 + var(--glow)*.45));
    will-change:transform}
  .fxhtp-frame{position:absolute;inset:10px;border-radius:16px;overflow:hidden;
    border:1.5px solid rgba(255,209,102,.75);
    box-shadow:inset 0 0 0 4px rgba(11,14,20,.55),inset 0 0 34px rgba(255,209,102,.18);
    padding:18px;display:flex;flex-direction:column;box-sizing:border-box;text-align:left}
  .fxhtp-foil,.fxhtp-glitter,.fxhtp-glare{position:absolute;inset:0;pointer-events:none;border-radius:16px}
  .fxhtp-foil{background:
      conic-gradient(from var(--ang) at var(--mx) var(--my),
        transparent 0deg,rgba(255,0,128,.4) 55deg,rgba(255,200,0,.4) 110deg,
        rgba(0,255,170,.4) 165deg,rgba(0,140,255,.45) 220deg,
        rgba(160,80,255,.4) 275deg,transparent 330deg),
      linear-gradient(var(--ang),transparent 18%,rgba(255,0,128,.32) 36%,
        rgba(255,200,0,.32) 47%,rgba(0,255,170,.32) 57%,
        rgba(0,140,255,.32) 67%,transparent 84%);
    background-size:100% 100%,260% 260%;
    background-position:0 0,var(--mx) var(--my);
    mix-blend-mode:color-dodge;opacity:calc(.45 + var(--glow)*.55)}
  .fxhtp-glitter{background-image:
      radial-gradient(circle,rgba(255,255,255,.95) .8px,transparent 1.4px),
      radial-gradient(circle,rgba(160,220,255,.9) .7px,transparent 1.3px),
      radial-gradient(circle,rgba(255,190,230,.9) .6px,transparent 1.2px);
    background-size:37px 41px,53px 47px,71px 67px;
    background-position:calc(var(--mx)*-.6) calc(var(--my)*-.6),
      calc(var(--mx)*.8) calc(var(--my)*.8),calc(var(--mx)*-.3) calc(var(--my)*.5);
    mix-blend-mode:overlay;opacity:calc(.25 + var(--glow)*.75)}
  .fxhtp-glare{background:radial-gradient(460px circle at var(--mx) var(--my),
      rgba(255,255,255,.42),rgba(255,255,255,.08) 42%,transparent 65%);
    mix-blend-mode:overlay;opacity:calc(.4 + var(--glow)*.6)}
  .fxhtp-top{display:flex;justify-content:space-between;align-items:baseline;
    transform:translateZ(46px);position:relative;z-index:2}
  .fxhtp-name{font-size:27px;font-weight:800;letter-spacing:.04em}
  .fxhtp-hp{color:#ffd166;font-weight:800}.fxhtp-hp b{font-size:24px}
  .fxhtp-art{margin:14px 0 12px;height:196px;border-radius:12px;position:relative;z-index:1;
    display:grid;place-items:center;transform:translateZ(30px);
    background:radial-gradient(220px 160px at 50% 62%,rgba(56,189,248,.5),transparent 70%),
      linear-gradient(160deg,#2b3a75,#131a36);
    border:1px solid rgba(160,190,255,.45);overflow:hidden}
  .fxhtp-art::before,.fxhtp-art::after{content:"";position:absolute;border-radius:50%;
    border:1.5px dashed rgba(160,220,255,.55)}
  .fxhtp-art::before{width:210px;height:210px}.fxhtp-art::after{width:150px;height:150px}
  .fxhtp-dragon{font-size:112px;line-height:1;filter:drop-shadow(0 10px 26px rgba(56,189,248,.75));
    transform:translateZ(34px)}
  .fxhtp-row{display:flex;justify-content:space-between;align-items:center;position:relative;
    z-index:2;transform:translateZ(40px)}
  .fxhtp-stars{color:#ffd166;letter-spacing:3px;text-shadow:0 0 12px rgba(255,209,102,.8)}
  .fxhtp-badge{background:linear-gradient(90deg,#7c6cff,#ff5d8f);border-radius:999px;
    padding:3px 12px;font-size:12px;font-weight:800}
  .fxhtp-desc{color:#c6d2ea;line-height:1.65;margin:12px 0;font-size:14px;position:relative;
    z-index:2;transform:translateZ(36px)}
  .fxhtp-stats{margin-top:auto;position:relative;z-index:2;transform:translateZ(40px);
    font-size:12px;color:#9fb0d0;display:grid;gap:7px}
  .fxhtp-bar{display:flex;align-items:center;gap:9px}.fxhtp-bar span{width:34px}
  .fxhtp-track{flex:1;height:7px;border-radius:99px;background:rgba(255,255,255,.13);overflow:hidden}
  .fxhtp-fill{height:100%;border-radius:99px;background:linear-gradient(90deg,#38bdf8,#a78bfa,#ff5d8f)}
  .fxhtp-serial{display:flex;justify-content:space-between;color:#7c8db3;font-size:11px;
    margin-top:12px;position:relative;z-index:2;transform:translateZ(40px)}
  .fxhtp-stamp{color:#ffd166;border:1px solid rgba(255,209,102,.7);border-radius:6px;padding:1px 7px}
  @media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}}`;

export default function HologramTiltPro({ maxTilt = 13 }: { maxTilt?: number }) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const scene = sceneRef.current, card = cardRef.current;
    if (!scene || !card) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const loop = (): void => {
      raf = 0; cx += (tx - cx) * .12; cy += (ty - cy) * .12;
      card.style.setProperty('--ry', cx + 'deg');
      card.style.setProperty('--rx', cy + 'deg');
      card.style.setProperty('--shx',(-cx*1.6)+'px');
      card.style.setProperty('--ang', (115 + cx * 7) + 'deg');
      card.style.setProperty('--glow', String(Math.min(1, Math.hypot(cx, cy) / maxTilt)));
      if (Math.abs(tx - cx) > .02 || Math.abs(ty - cy) > .02)
        raf = requestAnimationFrame(loop);
    };
    const kick = (): void => { if (!raf) raf = requestAnimationFrame(loop); };
    const onMove = (e: PointerEvent): void => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      tx = (px - .5) * maxTilt * 2; ty = (.5 - py) * maxTilt * 1.7;
      card.style.setProperty('--mx', (px * 100) + '%');
      card.style.setProperty('--my', (py * 100) + '%');
      kick();
    };
    const onLeave = (): void => {
      tx = ty = 0;
      card.style.setProperty('--mx', '50%');
      card.style.setProperty('--my', '50%');
      kick();
    };
    scene.addEventListener('pointermove', onMove);
    scene.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      scene.removeEventListener('pointermove', onMove);
      scene.removeEventListener('pointerleave', onLeave);
    };
  }, [maxTilt]);
  return (
    <div className="fxhtp">
      <style>{CSS}</style>
      <main className="fxhtp-main"><div className="fxhtp-wrap">
        <h1>全息倾斜卡 Pro</h1>
        <p className="fxhtp-hint">移动鼠标或手指滑动——彩虹膜、闪粉与眩光随角度流动</p>
        <div className="fxhtp-scene" ref={sceneRef}>
          <section className="fxhtp-card" ref={cardRef} aria-label="星渊龙王全息稀有卡">
            <div className="fxhtp-frame">
              <div className="fxhtp-top"><span className="fxhtp-name">星渊龙王</span>
                <span className="fxhtp-hp">HP <b>340</b></span></div>
              <div className="fxhtp-art"><div className="fxhtp-dragon" aria-hidden="true">🐉</div></div>
              <div className="fxhtp-row"><span className="fxhtp-stars">★★★★★</span>
                <span className="fxhtp-badge">全息稀有 · UR</span></div>
              <p className="fxhtp-desc">栖于星渊裂隙的古龙，鳞片折射虹光。倾斜卡面时，全息膜与闪粉会随视角苏醒。</p>
              <div className="fxhtp-stats">
                <div className="fxhtp-bar"><span>攻击</span>
                  <div className="fxhtp-track"><div className="fxhtp-fill" style={{ width: '92%' }} /></div><b>92</b></div>
                <div className="fxhtp-bar"><span>防御</span>
                  <div className="fxhtp-track"><div className="fxhtp-fill" style={{ width: '78%' }} /></div><b>78</b></div>
                <div className="fxhtp-bar"><span>速度</span>
                  <div className="fxhtp-track"><div className="fxhtp-fill" style={{ width: '85%' }} /></div><b>85</b></div>
              </div>
              <div className="fxhtp-serial"><span>FXBITS · No.001/100</span>
                <span className="fxhtp-stamp">✦ HOLO PRO</span></div>
              <div className="fxhtp-foil" /><div className="fxhtp-glitter" /><div className="fxhtp-glare" />
            </div>
          </section>
        </div>
      </div></main>
    </div>
  );
}
