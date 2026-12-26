export default function CheckboxCheck({ label = '我已阅读并同意服务条款' }: { label?: string }) {
  return (<>
    <style>{`.fx-check{display:inline-flex;align-items:center;gap:12px;cursor:pointer;font-size:16px;color:#c8d0de}
      .fx-check input{position:absolute;opacity:0;width:0;height:0}
      .fx-check .box{width:28px;height:28px;border-radius:8px;border:2px solid #3a4a73;background:#121722;display:grid;place-items:center;transition:background .25s,border-color .25s}
      .fx-check svg{width:18px;height:18px}
      .fx-check path{fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:24;stroke-dashoffset:24;transition:stroke-dashoffset .35s ease .05s}
      .fx-check input:checked+.box{background:linear-gradient(135deg,#4f7cff,#7a4fff);border-color:transparent}
      .fx-check input:checked+.box path{stroke-dashoffset:0}
      .fx-check input:focus-visible+.box{box-shadow:0 0 0 3px rgba(79,124,255,.4)}
      @media (prefers-reduced-motion: reduce){.fx-check path,.fx-check .box{transition:none}}`}</style>
    <label className="fx-check">
      <input type="checkbox"/>
      <span className="box"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5 L10 18 L20 6"/></svg></span>
      {label}
    </label></>);
}
