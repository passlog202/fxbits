export default function OrbitLoader() {
  return (<>
    <style>{`.fx-orbit{position:relative;width:96px;height:96px}
      .fx-orbit .ring{position:absolute;inset:0;border-radius:50%;border:1px dashed rgba(130,160,230,.35)}
      .fx-orbit .core{position:absolute;left:50%;top:50%;width:18px;height:18px;border-radius:50%;
        transform:translate(-50%,-50%);
        background:radial-gradient(circle at 35% 35%,#bcd2ff,#4f7cff 65%,#7a4fff);
        box-shadow:0 0 22px rgba(95,130,255,.8);animation:fx-pulse 1.8s ease-in-out infinite}
      .fx-orbit .sat-wrap{position:absolute;inset:0;animation:fx-orbit 1.8s linear infinite}
      .fx-orbit .sat{position:absolute;left:50%;top:-5px;width:11px;height:11px;border-radius:50%;
        transform:translateX(-50%);background:#2fd4c4;box-shadow:0 0 14px #2fd4c4}
      .fx-orbit .sat2-wrap{animation-duration:2.7s;animation-direction:reverse}
      .fx-orbit .sat2{top:auto;bottom:-4px;width:8px;height:8px;background:#ffd166;box-shadow:0 0 12px #ffd166}
      @keyframes fx-orbit{to{transform:rotate(360deg)}}
      @keyframes fx-pulse{50%{transform:translate(-50%,-50%) scale(1.22)}}
      @media (prefers-reduced-motion: reduce){.fx-orbit *{animation:none!important}}`}</style>
    <div className="fx-orbit" role="status" aria-label="加载中">
      <span className="ring" /><span className="sat-wrap"><span className="sat" /></span>
      <span className="sat-wrap sat2-wrap"><span className="sat sat2" /></span>
      <span className="core" />
    </div></>);
}
