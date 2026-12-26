export default function Marquee({ items = ['零构建','复制即用','中文原理','性能标注','AI 提示词'], duration = 22 }:
  { items?: string[]; duration?: number }) {
  const row = (hidden: boolean) => items.map((t, i) =>
    <span key={(hidden ? 'b' : 'a') + i} aria-hidden={hidden || undefined}
      style={{ padding: '0 28px', fontWeight: 800, whiteSpace: 'nowrap' }}>{t} <i style={{ color: '#4f7cff', fontStyle: 'normal' }}>✦</i></span>);
  return (<>
    <style>{`.fx-marquee{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
      .fx-track{display:flex;width:max-content;animation:fx-scroll linear infinite}
      .fx-marquee:hover .fx-track{animation-play-state:paused}
      @keyframes fx-scroll{to{transform:translateX(-50%)}}
      @media (prefers-reduced-motion: reduce){.fx-track{animation:none}}`}</style>
    <div className="fx-marquee"><div className="fx-track" style={{ animationDuration: `${duration}s` }}>
      {row(false)}{row(true)}</div></div></>);
}
