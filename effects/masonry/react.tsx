export default function Masonry({ items }: { items: { title: string; text: string; height: number; gradient: string }[] }) {
  return (<>
    <style>{`.fx-masonry{columns:3 240px;column-gap:18px}
      .fx-masonry figure{margin:0 0 18px;break-inside:avoid;border-radius:18px;padding:22px;box-sizing:border-box;
        border:1px solid rgba(160,185,255,.16);transition:transform .3s cubic-bezier(.2,.8,.3,1.2),box-shadow .3s}
      .fx-masonry figure:hover{transform:translateY(-5px);box-shadow:0 22px 44px rgba(0,0,0,.45)}
      .fx-masonry b{font-size:19px;display:block;margin-bottom:8px}
      .fx-masonry span{color:rgba(235,240,255,.82);line-height:1.65;font-size:14px}
      @media (prefers-reduced-motion: reduce){.fx-masonry figure{transition:none}}`}</style>
    <div className="fx-masonry">
      {items.map(it => <figure key={it.title} style={{ height: it.height, background: it.gradient }}>
        <b>{it.title}</b><span>{it.text}</span></figure>)}
    </div></>);
}
