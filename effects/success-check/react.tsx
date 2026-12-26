export default function SuccessCheck({ text = '操作成功' }: { text?: string }) {
  return (<>
    <style>{`.fx-success{text-align:center}
      .fx-success svg{width:110px;height:110px}
      .fx-success .ring{fill:none;stroke:#2fd48c;stroke-width:4;stroke-linecap:round;stroke-dasharray:290;stroke-dashoffset:290;transform:rotate(-90deg);transform-origin:50% 50%;animation:fx-draw .7s ease forwards}
      .fx-success .tick{fill:none;stroke:#2fd48c;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:70;stroke-dashoffset:70;animation:fx-draw .45s ease .55s forwards}
      @keyframes fx-draw{to{stroke-dashoffset:0}}
      @media (prefers-reduced-motion: reduce){.fx-success .ring,.fx-success .tick{animation:none;stroke-dashoffset:0}}`}</style>
    <div className="fx-success" role="status" aria-label={text}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle className="ring" cx="50" cy="50" r="46"/>
        <path className="tick" d="M30 52 L45 67 L72 36"/>
      </svg><p style={{color:'#aeb9cc'}}>{text}</p></div></>);
}
